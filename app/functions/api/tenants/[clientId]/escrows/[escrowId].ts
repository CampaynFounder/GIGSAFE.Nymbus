import { getDB } from '../../../../lib/db';
import { verifyJWT } from '../../../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: Escrow detail with events
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const clientId = params.clientId as string;
  const escrowId = params.escrowId as string;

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

  const escrows = await db`
    SELECT e.*, u.name as worker_name, u.email as worker_email
    FROM escrows e
    JOIN users u ON e.worker_id = u.id
    WHERE e.id = ${escrowId} AND e.tenant_id = ${tenantId}
  `;

  if (escrows.length === 0) {
    return new Response(JSON.stringify({ error: 'Escrow not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }

  // Workers can only see their own
  if (payload.role === 'worker' && escrows[0].worker_id !== payload.sub) {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const events = await db`
    SELECT * FROM escrow_events
    WHERE escrow_id = ${escrowId}
    ORDER BY created_at ASC
  `;

  // Get share token if exists
  const tokens = await db`
    SELECT token, expires_at, used_at FROM escrow_tokens
    WHERE escrow_id = ${escrowId}
    ORDER BY created_at DESC LIMIT 1
  `;

  return new Response(
    JSON.stringify({
      escrow: escrows[0],
      events,
      share_token: tokens.length > 0 ? tokens[0].token : null,
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};

// PATCH: Update escrow status
export const onRequestPatch: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const clientId = params.clientId as string;
  const escrowId = params.escrowId as string;

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload) {
    return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const { status, note } = await context.request.json() as { status: string; note?: string };

  const tenants = await db`SELECT id FROM tenants WHERE client_id = ${clientId}`;
  if (tenants.length === 0) {
    return new Response(JSON.stringify({ error: 'Tenant not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }
  const tenantId = tenants[0].id;

  const escrows = await db`SELECT * FROM escrows WHERE id = ${escrowId} AND tenant_id = ${tenantId}`;
  if (escrows.length === 0) {
    return new Response(JSON.stringify({ error: 'Escrow not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }

  const oldStatus = escrows[0].status;
  await db`UPDATE escrows SET status = ${status}, updated_at = NOW() WHERE id = ${escrowId}`;

  await db`
    INSERT INTO escrow_events (escrow_id, event_type, old_status, new_status, actor_id, actor_type, metadata)
    VALUES (${escrowId}, 'status_change', ${oldStatus}, ${status}, ${payload.sub}, ${payload.role}, ${JSON.stringify({ note: note || '' })})
  `;

  return new Response(
    JSON.stringify({ success: true, old_status: oldStatus, new_status: status }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
