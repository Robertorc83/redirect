import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import type { PasswordHasher } from "@/domain/ports/password-hasher";

const KEY_LENGTH = 64;
const options = { N: 2 ** 17, r: 8, p: 1, maxmem: 256 * 1024 * 1024 };

function derive(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password.normalize("NFKC"), salt, KEY_LENGTH, options, (error, key) =>
      error ? reject(error) : resolve(key),
    );
  });
}

/** Stored as "salt:key", both base64url. */
export const scryptPasswordHasher: PasswordHasher = {
  async hash(password) {
    const salt = randomBytes(16);
    const key = await derive(password, salt);
    return `${salt.toString("base64url")}:${key.toString("base64url")}`;
  },
  async verify(password, hash) {
    const [salt, key] = (hash ?? "").split(":").map((part) => Buffer.from(part, "base64url"));
    const actual = await derive(password, hash ? salt : Buffer.alloc(16));
    return hash !== null && key?.length === KEY_LENGTH && timingSafeEqual(actual, key);
  },
};
