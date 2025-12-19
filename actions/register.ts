"use server";

import db from "@/lib/db";
import { validateRegisterFormData } from "@/lib/validation/register";
import { RegisterFormData } from "@/types/auth";
import { hash } from "bcryptjs";

export async function register(formData: RegisterFormData) {
  // validate the credentiales
  const { data, errors } = validateRegisterFormData(formData);
  if (errors) {
    return { errors, user: null };
  }
  const existUser = await db.user.findUnique({
    where: { email: data?.email },
  });
  if (existUser) {
    return {
      errors: { email: ["user already exist with this email"] },
      user: null,
    };
  }
  if (data) {
    const { userName, email, password } = data;
    const hashedPassord = await hash(password, 12);

    const user = await db.user.create({
      data: {
        userName,
        email,
        password: hashedPassord,
      },
      select: {
        id: true,
        userName: true,
        email: true,
        isAdmin: true,
        createdAt: true,
        updatedAt: true,
        deletedAt: true,
      },
    });
    return { user, errors: null };
  }
  return { user: null, errors: null };
}
