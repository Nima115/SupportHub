import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(16).default("local-development-secret-change-me"),
  PORT: z.coerce.number().default(4000)
});

export const config = envSchema.parse(process.env);
