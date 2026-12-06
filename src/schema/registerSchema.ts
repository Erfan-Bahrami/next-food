import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string()
    .min(3, "نام کاربری باید بیشتر از 3 کاراکتر باشد"),

  email: z
    .string()
    .min(1, "ایمیل اجباری است")
    .email("ایمیل نا معتبر است"),

  password: z
    .string()
    .min(8, "رمز عبور باید بیشتر از 8 کاراکتر باشم"),

  confirmPassword: z
    .string()
    .min(1, "لطفا رمز عبور را تکرار کنید"),
}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "رمز عبور یکسان نیست",
    path: ["confirmPassword"],
  }
);
export type RegisterFormData = z.infer<typeof registerSchema>;