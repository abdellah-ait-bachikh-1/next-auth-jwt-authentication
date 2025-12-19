"use client";
import { isErrorField } from "@/lib/utils";
import { validateLoginFormData } from "@/lib/validation/login";
import { LoginFormData, ValidationResults } from "@/types/auth";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const LoginForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });
  const [fieldsErrors, setFieldsErrors] =
    useState<ValidationResults<LoginFormData>["errors"]>(null);
  const [isPending, setIsPending] = useState(false);

  const handleChange = (field: keyof LoginFormData, value: string) => {
    const updatedFormData = { ...formData, [field]: value };
    setFormData((prev) => updatedFormData);
    const { errors } = validateLoginFormData(updatedFormData);
    if (errors && errors[field] && errors[field].length > 0) {
      setFieldsErrors((prev) => ({ ...prev, [field]: errors[field] }));
    } else {
      setFieldsErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPending(true);
    try {
      const { errors } = validateLoginFormData(formData);
      if (errors) {
        setFieldsErrors(errors);
        return;
      }
      const result = await signIn("credentials", {
        ...formData,
        redirect: false,
      });
      if (!result?.ok) {
        setFieldsErrors({
          email: ["email or password incorect"],
          password: ["email or password incorect"],
        });
        return;
      } else {
        setFieldsErrors(null);
        setFormData({ email: "", password: "" });
        router.push("/");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsPending(false);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 w-full md:w-125 m-2 bg-amber-50 rounded-2xl p-3"
    >
      <div className="flex items-center justify-center">
        <h1 className="font-semibold text-3xl">Login</h1>
      </div>
      <div className="flex flex-col gap-2">
        <Input
          label="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          isInvalid={isErrorField(fieldsErrors, "email")}
          errorMessage={
            fieldsErrors && isErrorField(fieldsErrors, "email")
              ? fieldsErrors["email"]?.map((item) => <p>- {item}</p>)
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
              ? fieldsErrors["password"]?.map((item) => <p>- {item}</p>)
              : null
          }
        />
        <Button isLoading={isPending} color="success" type="submit">
          Login
        </Button>
      </div>
    </form>
  );
};

export default LoginForm;
