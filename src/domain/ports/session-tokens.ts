export interface SessionClaims {
  readonly adminId: string;
  readonly sessionVersion: number;
}

export interface SessionTokens {
  issue(claims: SessionClaims): Promise<string>;
  /** Returns null when the token is invalid or expired. */
  verify(token: string): Promise<SessionClaims | null>;
}
