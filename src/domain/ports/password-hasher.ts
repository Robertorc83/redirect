export interface PasswordHasher {
  hash(password: string): Promise<string>;
  /** With no hash, does the same work and returns false, so timing reveals nothing. */
  verify(password: string, hash: string | null): Promise<boolean>;
}
