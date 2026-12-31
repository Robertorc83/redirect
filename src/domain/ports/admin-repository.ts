import type { Admin } from "@/domain/entities/admin";

export interface AdminRepository {
  findByEmail(email: string): Promise<Admin | null>;
  findById(id: string): Promise<Admin | null>;
  /** Creates the admin, or replaces the password and revokes existing sessions. */
  save(email: string, passwordHash: string): Promise<void>;
  revokeSessions(id: string): Promise<void>;
}
