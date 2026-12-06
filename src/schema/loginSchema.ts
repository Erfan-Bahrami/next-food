import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "وارد کردن ایمیل الزامی است")
    .email("فرمت ایمیل معتبر نیست"),

  password: z
    .string()
    .min(1, "وارد کردن رمز عبور الزامی است"),
});

export type LoginFormData = z.infer<typeof loginSchema>;