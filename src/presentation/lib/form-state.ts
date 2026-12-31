export interface FormState {
  message?: string;
  /** Messages keyed by field name. */
  errors?: Record<string, string>;
}

export type FormAction = (state: FormState, formData: FormData) => Promise<FormState>;

export interface LoginState {
  message?: string;
  email?: string;
}
