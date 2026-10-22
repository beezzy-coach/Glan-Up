/**
 * Point d'entrée du serveur.
 */
import { createApp } from "./app";
import { env } from "./config/env";
import { prisma } from "./lib/prisma";

const app = createApp();

const server = app.listen(env.PORT, () => {
  console.log(`🚜 API Glan'Up démarrée sur http://localhost:${env.PORT} (${env.NODE_ENV})`);
});

// Arrêt propre : on ferme le serveur HTTP puis la connexion à la base.
async function shutdown(signal: string) {
  console.log(`\n${signal} reçu, arrêt en cours...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
