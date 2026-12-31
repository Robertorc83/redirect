import { spawnSync } from "node:child_process";
import { randomBytes, randomUUID } from "node:crypto";

import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";
import { sqliteAdminRepository } from "@/infrastructure/repositories/sqlite-admin-repository";

/**
 * Creates an admin, or resets the password of an existing one.
 * With --remote it uses the production D1 database, and with --local Wrangler's local copy of it.
 */
const args = process.argv.slice(2);
const target = args.find((arg) => arg === "--remote" || arg === "--local");
const email = args
  .find((arg) => !arg.startsWith("--"))
  ?.trim()
  .toLowerCase();
if (!email?.includes("@")) {
  console.error("Usage: npm run admin:create -- someone@example.com [--remote]");
  process.exit(1);
}

const chosen = process.env.ADMIN_PASSWORD;
if (chosen && chosen.length < 12) {
  console.error("ADMIN_PASSWORD must have at least 12 characters.");
  process.exit(1);
}

const password = chosen || randomBytes(12).toString("base64url");
const hash = await scryptPasswordHasher.hash(password);

if (target) {
  const quote = (value: string) => `'${value.replaceAll("'", "''")}'`;
  const statement = `INSERT INTO admins (id, email, password_hash)
    VALUES (${[randomUUID(), email, hash].map(quote).join(", ")})
    ON CONFLICT (email) DO UPDATE
    SET password_hash = excluded.password_hash, session_version = session_version + 1`;
  const { status } = spawnSync(
    "npx",
    ["wrangler", "d1", "execute", "DB", target, "--yes", "--command", statement],
    { stdio: ["ignore", "ignore", "inherit"] },
  );
  if (status !== 0) process.exit(1);
} else {
  await sqliteAdminRepository.save(email, hash);
}
console.log(`Admin ready: ${email}`);
if (!chosen) console.log(`Password: ${password}`);
