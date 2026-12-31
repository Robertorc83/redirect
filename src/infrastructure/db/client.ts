import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";

import { drizzle, type SqliteRemoteDatabase } from "drizzle-orm/sqlite-proxy";

import { D1_URL, onCloudflare } from "@/infrastructure/cloudflare";

export type Database = SqliteRemoteDatabase;

/** Runs one statement and returns its rows as arrays of column values. */
type Execute = (sql: string, params: unknown[]) => Promise<unknown[][]>;

const executeOnD1: Execute = async (sql, params) => {
  const response = await fetch(D1_URL, { method: "POST", body: JSON.stringify({ sql, params }) });
  if (!response.ok) throw new Error(`D1 query failed: ${await response.text()}`);
  return response.json();
};

function localExecutor(): Execute {
  const file =
    process.env.DATABASE_FILE ||
    path.join(/* turbopackIgnore: true */ process.cwd(), ".data/clay-studio.db");
  if (file !== ":memory:") mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new DatabaseSync(file, { timeout: 5000 });
  return async (sql, params) => {
    const statement = sqlite.prepare(sql);
    statement.setReturnArrays(true);
    return statement.all(...(params as SQLInputValue[])) as unknown as unknown[][];
  };
}

function connect(): Database {
  const execute = onCloudflare() ? executeOnD1 : localExecutor();
  return drizzle(async (sql, params, method) => {
    const rows = await execute(sql, params);
    // For "get", Drizzle expects the single row itself, or undefined.
    return { rows: method === "get" ? (rows[0] as unknown[]) : rows };
  });
}

const globalStore = globalThis as { database?: Database };

/** Kept on globalThis so hot reloads in development reuse the connection. */
export function getDatabase(): Database {
  return (globalStore.database ??= connect());
}
