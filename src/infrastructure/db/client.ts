import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import postgres from "postgres";

export type Database = PostgresJsDatabase & { $client: postgres.Sql };

function connect(): Database {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");
  return drizzle({ client: postgres(url, { max: 5 }), casing: "snake_case" });
}

const globalStore = globalThis as { database?: Database };

/** Kept on globalThis so hot reloads in development reuse the connection pool. */
export function getDatabase(): Database {
  return (globalStore.database ??= connect());
}
