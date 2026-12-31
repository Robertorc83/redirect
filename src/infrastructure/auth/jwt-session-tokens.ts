import { jwtVerify, SignJWT } from "jose";
import { JOSEError } from "jose/errors";

import type { SessionTokens } from "@/domain/ports/session-tokens";

export const SESSION_LIFETIME_SECONDS = 12 * 60 * 60;

const ALGORITHM = "HS256";
const ISSUER = "clay-studio";
const AUDIENCE = "clay-studio-admin";

function secretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("SESSION_SECRET must have at least 32 characters. See .env.example.");
  }
  return new TextEncoder().encode(secret);
}

export const jwtSessionTokens: SessionTokens = {
  issue: ({ adminId, sessionVersion }) =>
    new SignJWT({ ver: sessionVersion })
      .setProtectedHeader({ alg: ALGORITHM })
      .setSubject(adminId)
      .setIssuer(ISSUER)
      .setAudience(AUDIENCE)
      .setIssuedAt()
      .setExpirationTime(`${SESSION_LIFETIME_SECONDS}s`)
      .sign(secretKey()),

  async verify(token) {
    try {
      const { payload } = await jwtVerify(token, secretKey(), {
        algorithms: [ALGORITHM],
        issuer: ISSUER,
        audience: AUDIENCE,
        requiredClaims: ["exp", "sub"],
      });
      if (!payload.sub || typeof payload.ver !== "number") return null;
      return { adminId: payload.sub, sessionVersion: payload.ver };
    } catch (error) {
      if (error instanceof JOSEError) return null;
      throw error;
    }
  },
};
