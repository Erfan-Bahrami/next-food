import {z} from "zod"

export const addProductSchema = z.object({
    name: z.string().min(3 , "نام باید حداقل ۳ کاراکتر باشد"),
    title: z.string().min(3 , "تایتل باید حداقل ۳ کاراکتر باشد"),
    price: z.number(),
    property: z.string().min(3 , "نام باید حداقل ۳ کاراکتر باشد"),
    time: z.string().min(5 , "زمان باید حداقل 5 کاراکتر باشد"),
   category: z.string().min(1, "لطفاً یک دسته‌بندی انتخاب کنید"),
    description:z.string().min(3 , "توضیحات باید حداقل ۳ کاراکتر باشد"),
    image: z
    .instanceof(File)
    .refine(
      (file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type),
      "فرمت تصویر باید JPG، PNG یا WEBP باشد"
    )
    .refine(
      (file) => file.size <= 2 * 1024 * 1024,
      "حجم تصویر نباید بیشتر از ۲ مگابایت باشد"
    ),
})

export type AddProductSchema = z.infer<typeof addProductSchema>;