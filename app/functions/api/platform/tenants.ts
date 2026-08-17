import { getDB } from '../../lib/db';
import { verifyJWT } from '../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: List all tenants (Nymbus platform admin)
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  // Verify auth (platform admin only)
  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload || payload.role !== 'platform_admin') {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const tenants = await db`
    SELECT t.*, 
           COUNT(DISTINCT u.id) FILTER (WHERE u.role = 'worker') as member_count,
           COUNT(DISTINCT e.id) FILTER (WHERE e.status IN ('pending', 'funded')) as active_escrows,
           COALESCE(SUM(e.amount), 0) as total_volume
    FROM tenants t
    LEFT JOIN users u ON u.tenant_id = t.id
    LEFT JOIN escrows e ON e.tenant_id = t.id
    GROUP BY t.id
    ORDER BY t.created_at DESC
  `;

  return new Response(JSON.stringify({ tenants }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
