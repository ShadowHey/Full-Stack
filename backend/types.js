import { z }  from "zod";
export const TodoParser = z.object({
    title:z.string().min(5).max(100),
    description:z.string().min(5).max(100),
})
export const todoIdValidator = z.object({
    id: z.string(),
})

