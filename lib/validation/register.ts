import { RegisterFormData, ValidationResults } from "@/types/auth";
import z from "zod";

export const registerSchemaValidation = z
  .object({
    userName: z
      .string("user name must be string")
      .trim()
      .min(1, "User Name is required")
      .min(3, "user name must be at list 3  chars"),
    email: z
      .string("email must be string")
      .trim()
      .min(1, "Email is required")
      .max(50)
      .email("email must be a valid email adress xxx@xxx.xx"),
    password: z
      .string("password must be string")
      .min(1, "Password is required")
      .min(8, "password mùust be ayt list 8chars "),
    confirmPassword: z
      .string("confirm password must be string")
      .min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "passwords not match",
    path: ["confirmPassword"],
  });

export const validateRegisterFormData = (
  formData: RegisterFormData
): ValidationResults<RegisterFormData> => {
  const result = registerSchemaValidation.safeParse(formData);
  if (result.success) {
    return { data: result.data, errors: null };
  }
  const errors = result.error?.flatten().fieldErrors;
  return { data: null, errors };
};
