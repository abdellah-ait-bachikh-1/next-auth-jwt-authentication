export type RegisterFormData = {
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export type ValidationResults<T> = {
  data: T | null;
  errors: Record<string, string[] | undefined> | null;
};
