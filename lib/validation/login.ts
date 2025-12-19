import { LoginFormData, ValidationResults } from "@/types/auth";
import z from "zod";

const loginSchemaValidation = z.object({
  email: z
    .string("Email must be string")
    .trim()
    .email("Email must be a valid email adress")
    .min(1, "Email is required")
    .max(50, "Email shold be 50 at max "),
  password: z
    .string("Password must be string")
    .min(1, "Password is Required")
    .min(8, "Password must be atlist 8 chars"),
});

export const validateLoginFormData = (
  formData: LoginFormData
): ValidationResults<LoginFormData> => {
  const result = loginSchemaValidation.safeParse(formData);
  if (result.success) {
    return { data: result.data, errors: null };
  }
  const errors = result.error.flatten().fieldErrors;
  return { data: null, errors };
};
