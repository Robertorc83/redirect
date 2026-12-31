export interface Admin {
  readonly id: string;
  readonly email: string;
  readonly passwordHash: string;
  /** Sessions carry this number; increasing it revokes every session issued before. */
  readonly sessionVersion: number;
}
