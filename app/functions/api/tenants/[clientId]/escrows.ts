import { getDB } from '../../../lib/db';
import { verifyJWT, signEscrowToken } from '../../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: List escrows for a tenant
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

  // Get tenant
  const tenants = await db`SELECT id FROM tenants WHERE client_id = ${clientId}`;
  if (tenants.length === 0) {
    return new Response(JSON.stringify({ error: 'Tenant not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }
  const tenantId = tenants[0].id;

  let escrows;
  if (payload.role === 'worker') {
    // Workers only see their own escrows
    escrows = await db`
      SELECT e.*, u.name as worker_name
      FROM escrows e
      JOIN users u ON e.worker_id = u.id
      WHERE e.tenant_id = ${tenantId} AND e.worker_id = ${payload.sub}
      ORDER BY e.created_at DESC
    `;
  } else {
    // Admins see all escrows in tenant
    escrows = await db`
      SELECT e.*, u.name as worker_name
      FROM escrows e
      JOIN users u ON e.worker_id = u.id
      WHERE e.tenant_id = ${tenantId}
      ORDER BY e.created_at DESC
    `;
  }

  return new Response(JSON.stringify({ escrows }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};

// POST: Create a new escrow
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const clientId = params.clientId as string;

  const authHeader = context.request.headers.get('Authorization');
  const token = authHeader?.replace('Bearer ', '');
  if (!token) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
  }

  const payload = await verifyJWT(token, env.JWT_SECRET);
  if (!payload || payload.role !== 'worker') {
    return new Response(JSON.stringify({ error: 'Only workers can create escrows' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
  }

  const { amount, description, payer_email, payer_name, due_date } = await context.request.json() as {
    amount: number;
    description: string;
    payer_email: string;
    payer_name: string;
    due_date?: string;
  };

  if (!amount || !description || !payer_email || !payer_name) {
    return new Response(JSON.stringify({ error: 'Required fields: amount, description, payer_email, payer_name' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  const tenants = await db`SELECT id FROM tenants WHERE client_id = ${clientId} AND status = 'approved'`;
  if (tenants.length === 0) {
    return new Response(JSON.stringify({ error: 'Tenant not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }
  const tenantId = tenants[0].id;

  const escrows = await db`
    INSERT INTO escrows (tenant_id, worker_id, amount, description, payer_email, payer_name, due_date)
    VALUES (${tenantId}, ${payload.sub}, ${amount}, ${description}, ${payer_email}, ${payer_name}, ${due_date || null})
    RETURNING *
  `;

  const escrow = escrows[0];

  // Generate a shareable payment token
  const escrowToken = await signEscrowToken(
    {
      escrow_id: escrow.id,
      tenant_id: tenantId,
      amount: escrow.amount,
      worker_name: payload.name,
      description: escrow.description,
    },
    env.JWT_SECRET,
    604800 // 7 days
  );

  // Store the token
  await db`
    INSERT INTO escrow_tokens (escrow_id, token, expires_at)
    VALUES (${escrow.id}, ${escrowToken}, NOW() + INTERVAL '7 days')
  `;

  // Create event
  await db`
    INSERT INTO escrow_events (escrow_id, event_type, new_status, actor_id, actor_type)
    VALUES (${escrow.id}, 'created', 'pending', ${payload.sub}, 'worker')
  `;

  return new Response(
    JSON.stringify({ escrow, share_token: escrowToken }),
    { status: 201, headers: { 'Content-Type': 'application/json' } }
  );
};
