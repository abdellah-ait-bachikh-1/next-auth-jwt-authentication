"use client";

import { RegisterFormData, ValidationResults } from "@/types/auth";
import { FormEvent, useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { register } from "@/actions/register";
import { isErrorField } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { validateRegisterFormData } from "@/lib/validation/register";
const RegisterForm = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<RegisterFormData>({
    userName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [fieldsErrors, setFieldsErrors] = useState<ValidationResults<RegisterFormData>["errors"]>(null);
  const [isPending, setIsPending] = useState(false);
  const handleChange = (field: keyof RegisterFormData, value: string) => {
    const updatedFormData = { ...formData, [field]: value };
    setFormData(updatedFormData);
    const { errors } = validateRegisterFormData(updatedFormData);
    if (errors && errors[field] && errors[field].length > 0) {
      console.log(errors);
      setFieldsErrors((prev) => ({ ...prev, [field]: errors[field] }));
    } else {
      setFieldsErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    // await new Promise((res) => setTimeout(res, 5000));
    const { errors, user } = await register(formData);
    setIsPending(false);
    if (errors) {
      setFieldsErrors(errors);
    } else if (user) {
      setFieldsErrors(null);
      router.push("/auth/login");
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 w-full md:w-125 m-2 bg-amber-50 rounded-2xl p-3"
    >
      <div className="flex item-center justify-center">
        <h1 className="font-semibold text-3xl">Register</h1>
      </div>
      <div className="flex flex-col gap-2">
        <Input
          label="User Name"
          value={formData.userName}
          onChange={(e) => handleChange("userName", e.target.value)}
          isInvalid={isErrorField(fieldsErrors, "userName")}
          errorMessage={
            fieldsErrors && isErrorField(fieldsErrors, "userName")
              ? fieldsErrors["userName"]?.map((item) => <p>- {item} </p>)
              : null
          }
        />
        <Input
          label="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          isInvalid={isErrorField(fieldsErrors, "email")}
          errorMessage={
            fieldsErrors && isErrorField(fieldsErrors, "email")
              ? fieldsErrors["email"]?.map((item) => <p>- {item} </p>)
              : null
          }
        />
        <Input
          label="Password"
          value={formData.password}
          onChange={(e) => handleChange("password", e.target.value)}
          isInvalid={isErrorField(fieldsErrors, "password")}
          errorMessage={
            fieldsErrors && isErrorField(fieldsErrors, "password")
              ? fieldsErrors["password"]?.map((item) => <p>- {item} </p>)
              : null
          }
        />
        <Input
          label="confirm Password"
          value={formData.confirmPassword}
          onChange={(e) => handleChange("confirmPassword", e.target.value)}
          isInvalid={isErrorField(fieldsErrors, "confirmPassword")}
          errorMessage={
            fieldsErrors && isErrorField(fieldsErrors, "confirmPassword")
              ? fieldsErrors["confirmPassword"]?.map((item) => <p>- {item} </p>)
              : null
          }
        />
      </div>
      <Button color="success" type="submit" isLoading={isPending}>
        Register
      </Button>
    </form>
  );
};

export default RegisterForm;
