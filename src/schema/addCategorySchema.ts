import {z} from "zod"

export const addcategorySchema = z.object({
    filter: z.string(),
     title: z.string().min(3 ,"تایتل باید حداقل ۳ کاراکتر باشد" ),
      
})
export type addcategoryFormData = z.infer<typeof addcategorySchema>;