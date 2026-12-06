import {z} from "zod"

export const addmenusSchema = z.object({
    href: z.string(),
     title: z.string().min(3 ,"تایتل باید حداقل ۳ کاراکتر باشد" ),
      
})
export type addmenusFormData = z.infer<typeof addmenusSchema>;