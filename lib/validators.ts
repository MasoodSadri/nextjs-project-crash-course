import { z } from 'zod'

export const insertProductSchema = z.object({
  name: z.string(),
  slug: z.string(),
  category: z.string(),
  brand: z.string(),
  description: z.string(),
  stock: z.coerce.number(),
  image: z.string(),
  price: z.string(),
})

export const signInFormSchema = z.object({
  email: z.string().email('ایمیل اشتباه هست'),
  password: z.string().min(5, 'رمز عبور باید حداقل ۵ کاراکتر باشد'),
})

export const signUpFormSchema = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
  confirmPassword: z.string(),
})
