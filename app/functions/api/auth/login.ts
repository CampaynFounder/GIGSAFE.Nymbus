import { getDB } from '../../lib/db';
import { signJWT } from '../../lib/jwt';
import { verifyPassword } from '../../lib/password';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  try {
    const { email, password } = await context.request.json() as {
      email: string;
      password: string;
    };

    if (!email || !password) {
      return new Response(
        JSON.stringify({ error: 'Email and password are required' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    // Find user
    const users = await db`
      SELECT u.id, u.email, u.name, u.password_hash, u.role, u.tenant_id, u.onboarding_status,
             t.client_id, t.name as tenant_name
      FROM users u
      LEFT JOIN tenants t ON u.tenant_id = t.id
      WHERE u.email = ${email.toLowerCase()}
    `;

    if (users.length === 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid email or password' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const user = users[0];

    // Verify password
    const valid = await verifyPassword(password, user.password_hash);
    if (!valid) {
      return new Response(
        JSON.stringify({ error: 'Invalid email or password' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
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
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          tenant_id: user.tenant_id,
          tenant_client_id: user.client_id,
          tenant_name: user.tenant_name,
          onboarding_status: user.onboarding_status,
        },
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
