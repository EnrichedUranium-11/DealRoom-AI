import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().default("https://placeholder.supabase.co"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().default("placeholder_anon_key"),
  SUPABASE_SERVICE_ROLE_KEY: z.string().default("placeholder_service_role_key"),
  NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: z.string().default("pk_test_placeholder"),
  CLERK_SECRET_KEY: z.string().default("sk_test_placeholder"),
  RESEND_API_KEY: z.string().default("re_placeholder"),
  FROM_EMAIL: z.string().default("noreply@dealroom.com"),
  DEFAULT_AI_PROVIDER: z.enum(["anthropic", "google"]).default("anthropic"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.warn("⚠️ Warning: Environment configuration incomplete:", parsed.error.flatten().fieldErrors);
}

export const env = parsed.success ? parsed.data : envSchema.parse({});
