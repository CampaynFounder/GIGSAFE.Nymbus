import { getDB } from '../../lib/db';
import { signJWT } from '../../lib/jwt';
import { hashPassword } from '../../lib/password';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  try {
    const body = await context.request.json() as {
      email: string;
      password: string;
      name: string;
      role: 'fi_admin' | 'worker';
      tenant_client_id?: string; // Required for workers
    };

    const { email, password, name, role, tenant_client_id } = body;

    if (!email || !password || !name || !role) {
      return new Response(
        JSON.stringify({ error: 'All fields are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    if (!['fi_admin', 'worker'].includes(role)) {
      return new Response(
        JSON.stringify({ error: 'Invalid role' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Check existing user
    const existing = await db`SELECT id FROM users WHERE email = ${email.toLowerCase()}`;
    if (existing.length > 0) {
      return new Response(
        JSON.stringify({ error: 'Email already registered' }),
        { status: 409, headers: { 'Content-Type': 'application/json' } }
      );
    }

    let tenantId: string | null = null;
    let onboardingStatus = 'approved';

    if (role === 'fi_admin') {
      // FI admins create a new tenant (pending approval)
      const clientId = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50);
      const tenants = await db`
        INSERT INTO tenants (client_id, name, status)
        VALUES (${clientId}, ${name}, 'pending')
        RETURNING id, client_id
      `;
      tenantId = tenants[0].id;
      onboardingStatus = 'pending';
    } else if (role === 'worker') {
      // Workers must join an existing approved tenant
      if (!tenant_client_id) {
        return new Response(
          JSON.stringify({ error: 'Tenant selection required for workers' }),
          { status: 400, headers: { 'Content-Type': 'application/json' } }
        );
      }
      const tenants = await db`
        SELECT id FROM tenants WHERE client_id = ${tenant_client_id} AND status = 'approved'
      `;
      if (tenants.length === 0) {
        return new Response(
          JSON.stringify({ error: 'Selected institution not found or not approved' }),
          { status: 404, headers: { 'Content-Type': 'application/json' } }
        );
      }
      tenantId = tenants[0].id;
    }

    // Hash password and create user
    const passwordHash = await hashPassword(password);
    const users = await db`
      INSERT INTO users (email, password_hash, name, role, tenant_id, onboarding_status)
      VALUES (${email.toLowerCase()}, ${passwordHash}, ${name}, ${role}, ${tenantId}, ${onboardingStatus})
      RETURNING id, email, name, role, tenant_id, onboarding_status
    `;

    const user = users[0];

    // Look up tenant client_id/name for immediate routing (avoids a second round-trip)
    let tenantClientId: string | null = null;
    let tenantName: string | null = null;
    if (tenantId) {
      const tenantRows = await db`SELECT client_id, name FROM tenants WHERE id = ${tenantId}`;
      if (tenantRows.length > 0) {
        tenantClientId = tenantRows[0].client_id;
        tenantName = tenantRows[0].name;
      }
    }

    // Sign JWT
    const token = await signJWT(
      {
        sub: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        tenant_id: user.tenant_id,
        onboarding_status: user.onboarding_status,
      },
      env.JWT_SECRET
    );

    return new Response(
      JSON.stringify({
        token,
        user: {
          ...user,
          tenant_client_id: tenantClientId,
          tenant_name: tenantName,
        },
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
