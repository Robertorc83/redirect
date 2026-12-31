import assert from "node:assert/strict";
import { test } from "node:test";

import { SignJWT } from "jose";

import { createAuthUseCases } from "@/application/use-cases/auth-use-cases";
import { jwtSessionTokens } from "@/infrastructure/auth/jwt-session-tokens";
import { scryptPasswordHasher } from "@/infrastructure/auth/scrypt-password-hasher";

process.env.SESSION_SECRET = "a-test-secret-of-at-least-32-characters";

async function setUp(allowed = true) {
  const admin = {
    id: "a1",
    email: "test@example.com",
    passwordHash: await scryptPasswordHasher.hash("correct horse"),
    sessionVersion: 1,
  };
  return createAuthUseCases({
    admins: {
      findByEmail: async (email) => (email === admin.email ? admin : null),
      findById: async (id) => (id === admin.id ? admin : null),
      save: async () => {},
      revokeSessions: async () => void admin.sessionVersion++,
    },
    hasher: scryptPasswordHasher,
    tokens: jwtSessionTokens,
    throttle: { registerAttempt: async () => allowed, clear: async () => {} },
  });
}

test("a valid login gives a working session, and logout revokes it", async () => {
  const auth = await setUp();
  const result = await auth.login(" Test@Example.com ", "correct horse");
  assert.ok(result.ok);
  assert.deepEqual(await auth.authenticate(result.token), { id: "a1", email: "test@example.com" });
  await auth.logout("a1");
  assert.equal(await auth.authenticate(result.token), null);
});

test("wrong passwords and unknown emails get the same answer", async () => {
  const auth = await setUp();
  const expected = { ok: false, reason: "invalid" };
  assert.deepEqual(await auth.login("test@example.com", "wrong"), expected);
  assert.deepEqual(await auth.login("nobody@example.com", "correct horse"), expected);
});

test("a throttled login fails even with the right password", async () => {
  const auth = await setUp(false);
  assert.deepEqual(await auth.login("test@example.com", "correct horse"), {
    ok: false,
    reason: "throttled",
  });
});

test("forged, expired and malformed tokens are rejected", async () => {
  const sign = (secret: string, expires: string) =>
    new SignJWT({ ver: 1 })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject("a1")
      .setIssuer("clay-studio")
      .setAudience("clay-studio-admin")
      .setExpirationTime(expires)
      .sign(new TextEncoder().encode(secret));
  const secret = process.env.SESSION_SECRET!;
  assert.ok(await jwtSessionTokens.verify(await sign(secret, "1h")));
  assert.equal(await jwtSessionTokens.verify(await sign(secret, "-1h")), null);
  assert.equal(await jwtSessionTokens.verify(await sign(`${secret}-other`, "1h")), null);
  assert.equal(await jwtSessionTokens.verify("nonsense"), null);
});
