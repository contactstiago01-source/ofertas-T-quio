import "dotenv/config";
import { z } from "zod";

const defaultFrontendOrigin = process.env.NODE_ENV === "production"
  ? "https://contactstiago01-source.github.io"
  : "http://localhost:5173";

const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1),
  PORT: z.coerce.number().int().min(1).max(65535).default(8080),
  FRONTEND_ORIGIN: z.string().default(defaultFrontendOrigin),
  SESSION_TTL_HOURS: z.coerce.number().int().min(1).max(720).default(12),
  INTEGRATION_ENCRYPTION_KEY: z.string().optional()
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Configuração inválida: ${parsed.error.issues.map(i => i.path.join(".")).join(", ")}`);
}

export const env = parsed.data;
export const isProduction = env.NODE_ENV === "production";
export const allowedOrigins = env.FRONTEND_ORIGIN.split(",").map(v => v.trim()).filter(Boolean);
