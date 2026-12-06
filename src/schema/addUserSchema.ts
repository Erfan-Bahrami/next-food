import {z} from "zod"

export const addUserSchema = z.object({
    name: z.string().min(3 , "نام باید حداقل ۳ کاراکتر باشد"),
    email: z.string().email("ایمیل معتبر نیست"),
     password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
  role: z.enum(["Admin", "User"]),
})
export type AddUserFormData = z.infer<typeof addUserSchema>;