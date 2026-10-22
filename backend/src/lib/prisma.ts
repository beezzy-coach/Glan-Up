/**
 * Client Prisma partagé (singleton).
 *
 * Instancier un seul PrismaClient évite d'ouvrir un pool de connexions
 * à chaque import / à chaque rechargement à chaud.
 */
import { PrismaClient } from "@prisma/client";
import { env } from "../config/env";

export const prisma = new PrismaClient({
  datasources: { db: { url: env.DATABASE_URL } },
  log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
});
