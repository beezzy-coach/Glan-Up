/**
 * Lecture et validation des variables d'environnement.
 *
 * On valide au démarrage avec zod : si une variable est invalide, le serveur
 * refuse de démarrer avec un message clair, plutôt que de planter plus tard.
 */
import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z
    .string()
    .url()
    .default("postgresql://glanup:glanup@localhost:5432/glanup?schema=public"),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  // TODO: À implémenter par le développeur (GLAN-008) — rendre obligatoire en production.
  JWT_SECRET: z.string().min(8).default("change-me-in-dev"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Variables d'environnement invalides :", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
