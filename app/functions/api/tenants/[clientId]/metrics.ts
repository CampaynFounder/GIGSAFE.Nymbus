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
  if (!payload) {
    return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const tenants = await db`SELECT id FROM tenants WHERE client_id = ${clientId}`;
  if (tenants.length === 0) {
    return new Response(JSON.stringify({ error: 'Tenant not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }
  const tenantId = tenants[0].id;

  // Get metrics based on role
  if (payload.role === 'worker') {
    const metrics = await db`
      SELECT 
        COALESCE(SUM(amount) FILTER (WHERE status IN ('pending', 'funded')), 0) as total_in_escrow,
        COUNT(*) FILTER (WHERE status = 'pending') as pending_count,
        COALESCE(SUM(amount) FILTER (WHERE status = 'released' AND updated_at > NOW() - INTERVAL '30 days'), 0) as released_this_month,
        COUNT(*) as total_escrows
      FROM escrows
      WHERE tenant_id = ${tenantId} AND worker_id = ${payload.sub}
    `;
    return new Response(JSON.stringify({ metrics: metrics[0] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }

  // Admin metrics
  const metrics = await db`
    SELECT 
      COALESCE(SUM(amount), 0) as total_volume,
      COUNT(*) FILTER (WHERE status IN ('pending', 'funded')) as active_escrows,
      COUNT(DISTINCT worker_id) as member_count,
      COALESCE(AVG(amount), 0) as avg_escrow_size,
      ROUND(COUNT(*) FILTER (WHERE status = 'funded')::numeric / NULLIF(COUNT(*), 0) * 100, 1) as funding_rate,
      ROUND(COUNT(*) FILTER (WHERE status = 'disputed')::numeric / NULLIF(COUNT(*), 0) * 100, 1) as dispute_rate
    FROM escrows
    WHERE tenant_id = ${tenantId}
  `;

  return new Response(JSON.stringify({ metrics: metrics[0] }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
