import request from "supertest";
import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../src/db", () => ({
  prisma: {
    offer: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
    },
  },
}));

import { createApp } from "../src/app";
import { prisma } from "../src/db";

const validOffer = {
  title: "Pommes de terre",
  product: "Pommes de terre",
  address: "Route de Beauvais, 60000 Allonne",
  latitude: 49.4,
  longitude: 2.05,
  availableFrom: "2026-10-23T08:00:00Z",
  availableUntil: "2026-10-30T18:00:00Z",
  farmerId: "11111111-1111-4111-8111-111111111111",
};

describe("offres", () => {
  beforeEach(() => vi.clearAllMocks());

  it("liste les offres", async () => {
    (prisma.offer.findMany as any).mockResolvedValue([{ id: "1" }]);
    const res = await request(createApp()).get("/offers");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("404 si l'offre n'existe pas", async () => {
    (prisma.offer.findUnique as any).mockResolvedValue(null);
    const res = await request(createApp()).get("/offers/abc");
    expect(res.status).toBe(404);
  });

  it("refuse une offre invalide", async () => {
    const res = await request(createApp()).post("/offers").send({ title: "x" });
    expect(res.status).toBe(400);
  });

  it("refuse une fin antérieure au début", async () => {
    const res = await request(createApp())
      .post("/offers")
      .send({ ...validOffer, availableUntil: "2026-10-01T00:00:00Z" });
    expect(res.status).toBe(400);
  });

  it("crée une offre valide", async () => {
    (prisma.offer.create as any).mockResolvedValue({ id: "1", ...validOffer });
    const res = await request(createApp()).post("/offers").send(validOffer);
    expect(res.status).toBe(201);
  });

  // TODO: À implémenter par le développeur (GLAN-008) : tests d'intégration contre une vraie base PostgreSQL
  it.todo("réserve une offre (GLAN-003)");
});
