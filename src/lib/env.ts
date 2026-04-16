import { z } from "zod"

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  AUTH_SECRET: z.string().min(1),
  AUTH_GOOGLE_ID: z.string().min(1),
  AUTH_GOOGLE_SECRET: z.string().min(1),
  ADMIN_EMAIL: z.string().email(),
  UPLOADTHING_TOKEN: z.string().min(1),
})

export const env = envSchema.parse(process.env)
