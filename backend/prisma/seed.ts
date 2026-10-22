import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const farmer = await prisma.user.upsert({
    where: { email: "agriculteur@glanup.dev" },
    update: {},
    create: { email: "agriculteur@glanup.dev", name: "Ferme du Soleil", role: "FARMER" },
  });
  await prisma.user.upsert({
    where: { email: "glaneur@glanup.dev" },
    update: {},
    create: { email: "glaneur@glanup.dev", name: "Camille Glaneuse", role: "GLEANER" },
  });

  const count = await prisma.offer.count();
  if (count === 0) {
    await prisma.offer.createMany({
      data: [
        {
          title: "Pommes de terre restées au champ",
          product: "Pommes de terre",
          quantityKg: 800,
          address: "Route de Beauvais, 60000 Allonne",
          latitude: 49.4,
          longitude: 2.05,
          availableFrom: new Date(),
          availableUntil: new Date(Date.now() + 7 * 24 * 3600 * 1000),
          farmerId: farmer.id,
        },
        {
          title: "Courges invendues calibre hors norme",
          product: "Courges",
          quantityKg: 300,
          address: "Chemin des Vignes, 49000 Angers",
          latitude: 47.47,
          longitude: -0.55,
          availableFrom: new Date(),
          availableUntil: new Date(Date.now() + 5 * 24 * 3600 * 1000),
          farmerId: farmer.id,
        },
      ],
    });
  }
}

main().finally(() => prisma.$disconnect());
