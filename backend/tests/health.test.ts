/**
 * Exemple de test d'API avec vitest + supertest.
 *
 * Prisma est "mocké" : ces tests n'ont PAS besoin d'une base de données.
 * Inspirez-vous de ce fichier pour tester vos propres routes.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

// vi.hoisted : la variable doit exister AVANT que vi.mock (remonté en haut du fichier) ne s'exécute
const { queryRawMock } = vi.hoisted(() => ({ queryRawMock: vi.fn() }));

vi.mock("../src/lib/prisma", () => ({
  prisma: { $queryRaw: queryRawMock },
}));

import { createApp } from "../src/app";

describe("GET /health", () => {
  // Accolades obligatoires : si un hook renvoie une fonction, vitest l'appelle
  // comme "cleanup" après le test (et mockReset() renvoie le mock lui-même !).
  beforeEach(() => {
    queryRawMock.mockReset();
  });

  it("renvoie 200 quand la base répond", async () => {
    queryRawMock.mockResolvedValue([{ "?column?": 1 }]);

    const res = await request(createApp()).get("/health");

    expect(res.status).toBe(200);
    expect(res.body).toMatchObject({ status: "ok", db: "up" });
  });

  it("renvoie 503 quand la base est injoignable", async () => {
    queryRawMock.mockRejectedValue(new Error("connection refused"));

    const res = await request(createApp()).get("/health");

    expect(res.status).toBe(503);
    expect(res.body).toMatchObject({ status: "degraded", db: "down" });
  });
});

describe("Routes inconnues", () => {
  it("renvoie 404", async () => {
    const res = await request(createApp()).get("/n-existe-pas");
    expect(res.status).toBe(404);
  });
});

// TODO: À implémenter par le développeur (GLAN-021) — tests d'intégration des routes
// /api/harvests et /api/auth (avec une vraie base de test).
