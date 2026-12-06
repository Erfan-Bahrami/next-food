import { z } from "zod";

export const messageSchema = z.object({
  name: z.string().min(3, "نام باید حداقل ۳ کاراکتر باشد"),
  email: z.string().email("ایمیل معتبر نیست"),
  phone: z.string().optional(),
  subject: z.string().min(1, "لطفاً موضوع پیام را انتخاب کنید"),
  message: z.string().min(10, "متن پیام باید حداقل ۱۰ کاراکتر باشد"),
});

export type MessageFormData = z.infer<typeof messageSchema>;