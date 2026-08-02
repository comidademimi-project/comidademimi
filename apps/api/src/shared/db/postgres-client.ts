import pg from 'pg';
import type { DatabaseClient, QueryParams, QueryRow } from './database-client.js';

export function createPostgresClient(connectionString: string): DatabaseClient {
  const pool = new pg.Pool({ connectionString });

  return {
    async query<T extends QueryRow = QueryRow>(sql: string, params: QueryParams = []) {
      const result = await pool.query<T>(sql, [...params]);
      return { rows: result.rows };
    },
    async close() {
      await pool.end();
    }
  };
}
