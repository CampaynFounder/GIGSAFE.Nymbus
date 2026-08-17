import { getDB } from '../../../lib/db';
import { verifyJWT } from '../../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const clientId = params.clientId as string;

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload || !['fi_admin', 'platform_admin'].includes(payload.role)) {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const tenants = await db`SELECT id FROM tenants WHERE client_id = ${clientId}`;
  if (tenants.length === 0) {
    return new Response(JSON.stringify({ error: 'Tenant not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }
  const tenantId = tenants[0].id;

  const members = await db`
    SELECT u.id, u.email, u.name, u.role, u.created_at,
           COUNT(e.id) as escrow_count,
           COALESCE(SUM(e.amount), 0) as total_volume,
           COUNT(e.id) FILTER (WHERE e.status IN ('pending', 'funded')) as active_escrows
    FROM users u
    LEFT JOIN escrows e ON e.worker_id = u.id
    WHERE u.tenant_id = ${tenantId} AND u.role = 'worker'
    GROUP BY u.id
    ORDER BY u.created_at DESC
  `;

  return new Response(JSON.stringify({ members }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
