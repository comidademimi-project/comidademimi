export type QueryParams = readonly unknown[];
export type QueryRow = Record<string, unknown>;

export interface DatabaseClient {
  query<T extends QueryRow = QueryRow>(sql: string, params?: QueryParams): Promise<{ rows: T[] }>;
  close(): Promise<void>;
}
