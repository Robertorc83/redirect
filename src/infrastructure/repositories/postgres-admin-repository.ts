import { eq, sql } from "drizzle-orm";

import type { AdminRepository } from "@/domain/ports/admin-repository";
import { getDatabase } from "@/infrastructure/db/client";
import { admins } from "@/infrastructure/db/schema";

const nextVersion = sql`${admins.sessionVersion} + 1`;

export const postgresAdminRepository: AdminRepository = {
  async findByEmail(email) {
    const [row] = await getDatabase().select().from(admins).where(eq(admins.email, email));
    return row ?? null;
  },
  async findById(id) {
    const [row] = await getDatabase().select().from(admins).where(eq(admins.id, id));
    return row ?? null;
  },
  async save(email, passwordHash) {
    await getDatabase()
      .insert(admins)
      .values({ email, passwordHash })
      .onConflictDoUpdate({
        target: admins.email,
        set: { passwordHash, sessionVersion: nextVersion },
      });
  },
  async revokeSessions(id) {
    await getDatabase()
      .update(admins)
      .set({ sessionVersion: nextVersion })
      .where(eq(admins.id, id));
  },
};
