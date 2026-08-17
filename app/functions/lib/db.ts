/**
 * Database connection helper for Cloudflare Functions
 * Uses Neon's serverless driver (HTTP mode) for edge-compatible PostgreSQL
 */

import { neon, NeonQueryFunction } from '@neondatabase/serverless';

export function getDB(env: { DATABASE_URL: string }): NeonQueryFunction<false, false> {
  return neon(env.DATABASE_URL);
}
