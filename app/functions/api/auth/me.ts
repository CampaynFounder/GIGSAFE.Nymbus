import { getDB } from '../../lib/db';
import { verifyJWT } from '../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: Refresh current user's profile from DB (source of truth, not just JWT claims)
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload) {
    return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const users = await db`
    SELECT u.id, u.email, u.name, u.role, u.tenant_id, u.onboarding_status,
           t.client_id as tenant_client_id, t.name as tenant_name, t.status as tenant_status
    FROM users u
    LEFT JOIN tenants t ON u.tenant_id = t.id
    WHERE u.id = ${payload.sub}
  `;

  if (users.length === 0) {
    return new Response(JSON.stringify({ error: 'User not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }

  const user = users[0];

  // Keep onboarding_status in sync with tenant status for fi_admins
  const onboardingStatus = user.role === 'fi_admin' ? user.tenant_status : user.onboarding_status;

  return new Response(
    JSON.stringify({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        tenant_id: user.tenant_id,
        tenant_client_id: user.tenant_client_id,
        tenant_name: user.tenant_name,
        onboarding_status: onboardingStatus,
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
