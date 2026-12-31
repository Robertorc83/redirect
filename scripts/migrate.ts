import { migrate } from "drizzle-orm/postgres-js/migrator";

import { getDatabase } from "@/infrastructure/db/client";

const database = getDatabase();
await migrate(database, { migrationsFolder: "drizzle" });
await database.$client.end();
console.log("Database is up to date.");
