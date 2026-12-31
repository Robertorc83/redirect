import type { Admin } from "@/domain/entities/admin";
import type { AdminRepository } from "@/domain/ports/admin-repository";
import type { LoginThrottle } from "@/domain/ports/login-throttle";
import type { PasswordHasher } from "@/domain/ports/password-hasher";
import type { SessionTokens } from "@/domain/ports/session-tokens";

export type LoginResult =
  { ok: true; token: string } | { ok: false; reason: "invalid" | "throttled" };

interface AuthDependencies {
  admins: AdminRepository;
  hasher: PasswordHasher;
  tokens: SessionTokens;
  throttle: LoginThrottle;
}

export function createAuthUseCases({ admins, hasher, tokens, throttle }: AuthDependencies) {
  return {
    async login(rawEmail: string, password: string): Promise<LoginResult> {
      const email = rawEmail.trim().toLowerCase();
      if (!(await throttle.registerAttempt(email))) return { ok: false, reason: "throttled" };

      const admin = await admins.findByEmail(email);
      const valid = await hasher.verify(password, admin?.passwordHash ?? null);
      if (!admin || !valid) return { ok: false, reason: "invalid" };

      await throttle.clear(email);
      const token = await tokens.issue({
        adminId: admin.id,
        sessionVersion: admin.sessionVersion,
      });
      return { ok: true, token };
    },

    async authenticate(token: string): Promise<Pick<Admin, "id" | "email"> | null> {
      const claims = await tokens.verify(token);
      if (!claims) return null;
      const admin = await admins.findById(claims.adminId);
      if (!admin || admin.sessionVersion !== claims.sessionVersion) return null;
      return { id: admin.id, email: admin.email };
    },

    /** Signs the admin out everywhere. */
    logout: (adminId: string): Promise<void> => admins.revokeSessions(adminId),
  };
}
