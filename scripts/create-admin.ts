import { randomBytes } from "node:crypto";

import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";
import { getDatabase } from "@/infrastructure/db/client";
import { postgresAdminRepository } from "@/infrastructure/repositories/postgres-admin-repository";

/** Creates an admin, or resets the password of an existing one. */
const email = process.argv[2]?.trim().toLowerCase();
if (!email?.includes("@")) {
  console.error("Usage: npm run admin:create -- someone@example.com");
  process.exit(1);
}

const chosen = process.env.ADMIN_PASSWORD;
if (chosen && chosen.length < 12) {
  console.error("ADMIN_PASSWORD must have at least 12 characters.");
  process.exit(1);
}

const password = chosen ?? randomBytes(12).toString("base64url");
await postgresAdminRepository.save(email, await scryptPasswordHasher.hash(password));
await getDatabase().$client.end();
console.log(`Admin ready: ${email}`);
if (!chosen) console.log(`Password: ${password}`);
