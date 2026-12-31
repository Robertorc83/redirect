import { eq, lt, sql } from "drizzle-orm";

import type { LoginThrottle } from "@/domain/ports/login-throttle";
import { getDatabase } from "@/infrastructure/db/client";
import { loginAttempts } from "@/infrastructure/db/schema";

const MAX_ATTEMPTS = 10;
const WINDOW_MS = 15 * 60 * 1000;

/** Counts per email, because client IP headers can be forged. */
export const d1LoginThrottle: LoginThrottle = {
  async registerAttempt(email) {
    const database = getDatabase();
    const windowStart = new Date(Date.now() - WINDOW_MS);
    await database.delete(loginAttempts).where(lt(loginAttempts.windowStartedAt, windowStart));
    // A single upsert, so parallel requests can't slip past the limit.
    const [row] = await database
      .insert(loginAttempts)
      .values({ email, attempts: 1 })
      .onConflictDoUpdate({
        target: loginAttempts.email,
        set: { attempts: sql`${loginAttempts.attempts} + 1` },
      })
      .returning({ attempts: loginAttempts.attempts });
    return row.attempts <= MAX_ATTEMPTS;
  },
  async clear(email) {
    await getDatabase().delete(loginAttempts).where(eq(loginAttempts.email, email));
  },
};
