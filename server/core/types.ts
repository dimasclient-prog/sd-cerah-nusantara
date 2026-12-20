export interface DbPreparedStatement {
  bind(...params: unknown[]): DbBoundStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success?: boolean; meta?: { changes?: number } }>;
}

export interface DbBoundStatement {
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ success?: boolean; meta?: { changes?: number } }>;
}

export interface DbAdapter {
  prepare(sql: string): DbPreparedStatement;
  exec(sql: string): Promise<void>;
}

export interface MediaObject {
  body: Uint8Array;
  contentType: string;
}

export interface MediaStorageAdapter {
  put(key: string, data: Uint8Array, contentType: string): Promise<void>;
  get(key: string): Promise<MediaObject | null>;
  delete(key: string): Promise<void>;
}

export type RoleSlug = "super_admin" | "administrator" | "editor" | "author";

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string | null;
  role_id: string;
  role_slug: RoleSlug;
  role_name: string;
  is_active: number;
  permissions: string[];
}

export interface AppEnv {
  ADMIN_INITIAL_EMAIL?: string;
  ADMIN_INITIAL_PASSWORD?: string;
  SESSION_SECRET?: string;
  SITE_URL?: string;
}

export interface AppContext {
  db: DbAdapter;
  storage: MediaStorageAdapter;
  env: AppEnv;
  clientIp: string;
}
