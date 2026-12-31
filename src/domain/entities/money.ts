/** Amounts are integers in the currency's minor unit (e.g. cents) to avoid rounding errors. */
export interface Money {
  readonly amount: number;
  readonly currency: "USD";
}
