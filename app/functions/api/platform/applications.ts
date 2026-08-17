import { getDB } from '../../lib/db';
import { verifyJWT } from '../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: List pending FI applications (Nymbus admin)
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload || payload.role !== 'platform_admin') {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const applications = await db`
    SELECT fa.*, t.client_id, t.name as tenant_name, t.status as tenant_status,
           u.email as applicant_email, u.name as applicant_name
    FROM fi_applications fa
    JOIN tenants t ON fa.tenant_id = t.id
    JOIN users u ON fa.user_id = u.id
    ORDER BY fa.created_at DESC
  `;

  // Also get pending tenants without formal applications (from registration)
  const pendingTenants = await db`
    SELECT t.*, u.email as admin_email, u.name as admin_name
    FROM tenants t
    JOIN users u ON u.tenant_id = t.id AND u.role = 'fi_admin'
    WHERE t.status = 'pending'
  `;

  return new Response(
    JSON.stringify({ applications, pending_tenants: pendingTenants }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};

// PATCH: Approve or reject a tenant
export const onRequestPatch: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload || payload.role !== 'platform_admin') {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const { tenant_id, decision, notes } = await context.request.json() as {
    tenant_id: string;
    decision: 'approved' | 'rejected';
    notes?: string;
  };

  if (!tenant_id || !decision) {
    return new Response(JSON.stringify({ error: 'tenant_id and decision required' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  // Update tenant status
  await db`UPDATE tenants SET status = ${decision}, updated_at = NOW() WHERE id = ${tenant_id}`;

  // Update the FI admin's onboarding status
  await db`UPDATE users SET onboarding_status = ${decision} WHERE tenant_id = ${tenant_id} AND role = 'fi_admin'`;

  return new Response(
    JSON.stringify({ success: true, tenant_id, decision }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
