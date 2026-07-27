import 'dotenv/config'
import { z } from 'zod'

const optionalEnvText = z.preprocess((value) => value === '' ? undefined : value, z.string().min(1).optional())

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  CORS_ORIGIN: z.string().default('http://127.0.0.1:5173'),
  SUPABASE_URL: z.string().url().optional(),
  SUPABASE_ANON_KEY: z.string().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  GMAIL_USER: z.preprocess((value) => value === '' ? undefined : value, z.string().email().optional()),
  GMAIL_APP_PASSWORD: optionalEnvText,
  GEMINI_API_KEY: optionalEnvText,
  ADMIN_SESSION_COOKIE_NAME: z.string().min(1).default('jikkei_admin_session'),
  ADMIN_COOKIE_DOMAIN: optionalEnvText,
  ADMIN_COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).default('lax'),
  CLOUDINARY_CLOUD_NAME: optionalEnvText,
  CLOUDINARY_API_KEY: optionalEnvText,
  CLOUDINARY_API_SECRET: optionalEnvText,
})

export const env = envSchema.parse(process.env)
