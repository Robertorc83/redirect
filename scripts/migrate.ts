import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/sqlite-proxy/migrator";

import { getDatabase } from "@/infrastructure/db/client";

/** Updates the local database. Production is migrated by the deploy workflow. */
const database = getDatabase();
await migrate(
  database,
  async (queries) => {
    for (const query of queries) await database.run(sql.raw(query));
  },
  { migrationsFolder: "drizzle" },
);
console.log("Database is up to date.");
