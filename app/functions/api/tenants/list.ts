import { getDB } from '../../lib/db';

interface Env {
  DATABASE_URL: string;
}

// GET: Public list of approved tenants (for worker signup dropdown)
export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { env } = context;
  const db = getDB(env);

  const tenants = await db`
    SELECT client_id, name FROM tenants WHERE status = 'approved' ORDER BY name ASC
  `;

  return new Response(JSON.stringify({ tenants }), { status: 200, headers: { 'Content-Type': 'application/json' } });
};
