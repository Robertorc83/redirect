export interface LoginThrottle {
  /** Counts an attempt and returns whether it may proceed. */
  registerAttempt(email: string): Promise<boolean>;
  clear(email: string): Promise<void>;
}
