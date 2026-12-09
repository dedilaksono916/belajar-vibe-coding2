import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

const databaseUrl = process.env.DATABASE_URL;

export const pool = databaseUrl ? mysql.createPool(databaseUrl) : null;

export const db = pool
  ? drizzle({
      client: pool,
      schema,
      mode: 'default',
    })
  : null;

export function getDb() {
  if (!db) {
    throw new Error('DATABASE_URL is not configured');
  }

  return db;
}

export async function checkDatabaseConnection(): Promise<{
  connected: boolean;
  error?: string;
}> {
  if (!db) {
    return {
      connected: false,
      error: 'DATABASE_URL is not configured',
    };
  }

  try {
    await db.execute(sql`SELECT 1`);
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : 'Unknown database error',
    };
  }
}
