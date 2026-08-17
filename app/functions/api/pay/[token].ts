import { getDB } from '../../lib/db';
import { verifyEscrowToken } from '../../lib/jwt';

interface Env {
  DATABASE_URL: string;
  JWT_SECRET: string;
}

// GET: Customer views escrow payment page (NO AUTH REQUIRED)
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const token = params.token as string;

  const payload = await verifyEscrowToken(token, env.JWT_SECRET);
  if (!payload) {
    return new Response(
      JSON.stringify({ error: 'Invalid or expired payment link' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Get escrow details
  const escrows = await db`
    SELECT e.*, t.name as tenant_name, t.client_id, u.name as worker_name
    FROM escrows e
    JOIN tenants t ON e.tenant_id = t.id
    JOIN users u ON e.worker_id = u.id
    WHERE e.id = ${payload.escrow_id}
  `;

  if (escrows.length === 0) {
    return new Response(
      JSON.stringify({ error: 'Escrow not found' }),
      { status: 404, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const escrow = escrows[0];

  return new Response(
    JSON.stringify({
      escrow: {
        id: escrow.id,
        amount: escrow.amount,
        description: escrow.description,
        status: escrow.status,
        due_date: escrow.due_date,
        worker_name: escrow.worker_name,
        tenant_name: escrow.tenant_name,
        payer_name: escrow.payer_name,
        created_at: escrow.created_at,
      },
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};

// POST: Customer takes action (fund, confirm, dispute)
export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { env, params } = context;
  const db = getDB(env);
  const token = params.token as string;

  const payload = await verifyEscrowToken(token, env.JWT_SECRET);
  if (!payload) {
    return new Response(
      JSON.stringify({ error: 'Invalid or expired payment link' }),
      { status: 401, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const { action, note } = await context.request.json() as {
    action: 'fund' | 'confirm' | 'dispute';
    note?: string;
  };

  if (!['fund', 'confirm', 'dispute'].includes(action)) {
    return new Response(
      JSON.stringify({ error: 'Invalid action. Must be: fund, confirm, or dispute' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Get current escrow status
  const escrows = await db`SELECT * FROM escrows WHERE id = ${payload.escrow_id}`;
  if (escrows.length === 0) {
    return new Response(JSON.stringify({ error: 'Escrow not found' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  }

  const escrow = escrows[0];
  let newStatus: string;

  switch (action) {
    case 'fund':
      if (escrow.status !== 'pending') {
        return new Response(JSON.stringify({ error: 'Escrow is not in pending status' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }
      newStatus = 'funded';
      break;
    case 'confirm':
      if (escrow.status !== 'funded') {
        return new Response(JSON.stringify({ error: 'Escrow is not in funded status' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }
      newStatus = 'released';
      break;
    case 'dispute':
      if (!['funded', 'pending'].includes(escrow.status)) {
        return new Response(JSON.stringify({ error: 'Cannot dispute this escrow' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
      }
      newStatus = 'disputed';
      break;
    default:
      return new Response(JSON.stringify({ error: 'Invalid action' }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }

  // Update escrow status
  await db`UPDATE escrows SET status = ${newStatus}, updated_at = NOW() WHERE id = ${payload.escrow_id}`;

  // Log event
  await db`
    INSERT INTO escrow_events (escrow_id, event_type, old_status, new_status, actor_type, metadata)
    VALUES (${payload.escrow_id}, 'status_change', ${escrow.status}, ${newStatus}, 'customer', ${JSON.stringify({ note: note || '' })})
  `;

  // Mark token as used
  await db`UPDATE escrow_tokens SET used_at = NOW() WHERE token = ${token}`;

  return new Response(
    JSON.stringify({ success: true, escrow_id: payload.escrow_id, new_status: newStatus }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};
