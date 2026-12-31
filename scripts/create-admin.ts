import { randomBytes, randomUUID } from "node:crypto";

import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";

import { d1, quote, target } from "./d1";

/** Creates an admin, or resets the password of an existing one. */
const email = process.argv[2]?.trim().toLowerCase();
if (!email?.includes("@")) {
  console.error("Usage: npm run admin:create -- someone@example.com [--remote]");
  process.exit(1);
}

const chosen = process.env.ADMIN_PASSWORD;
if (chosen && chosen.length < 12) {
  console.error("ADMIN_PASSWORD must have at least 12 characters.");
  process.exit(1);
}

const password = chosen ?? randomBytes(12).toString("base64url");
const hash = await scryptPasswordHasher.hash(password);
d1(
  ["raw"],
  "--sql",
  `INSERT INTO admins (id, email, password_hash) VALUES (${[randomUUID(), email, hash].map(quote).join(", ")})
   ON CONFLICT (email) DO UPDATE SET password_hash = excluded.password_hash, session_version = session_version + 1;`,
);
console.log(`Admin ready in ${target}: ${email}`);
if (!chosen) console.log(`Password: ${password}`);
