/**
 * Données de démonstration — exécuté par `npx prisma db seed`.
 *
 * Le script est idempotent : il supprime les surplus existants et "upsert" les
 * utilisateurs, on peut donc le relancer autant de fois que nécessaire.
 *
 * Les surplus sont situés autour de Lille (59), pour que la carte ait du sens.
 */
import { PrismaClient, HarvestStatus, QuantityUnit, Role } from "@prisma/client";

const prisma = new PrismaClient();

// ⚠️ Faux hash : l'authentification n'est pas encore implémentée.
// TODO: À implémenter par le développeur (GLAN-008) — générer un vrai hash bcrypt
// (ex: bcrypt.hashSync("password123", 10)) pour pouvoir se connecter avec ces comptes.
const FAKE_PASSWORD_HASH = "not-a-real-hash";

/** Renvoie une date à J+n (à minuit). */
function inDays(n: number): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
}

async function main() {
  console.log("🌱 Seed Glan'Up...");

  const [marie, paul] = await Promise.all([
    prisma.user.upsert({
      where: { email: "marie.ferme@example.com" },
      update: {},
      create: {
        email: "marie.ferme@example.com",
        passwordHash: FAKE_PASSWORD_HASH,
        firstName: "Marie",
        lastName: "Dupont",
        role: Role.FARMER,
        phone: "06 00 00 00 01",
      },
    }),
    prisma.user.upsert({
      where: { email: "paul.champs@example.com" },
      update: {},
      create: {
        email: "paul.champs@example.com",
        passwordHash: FAKE_PASSWORD_HASH,
        firstName: "Paul",
        lastName: "Martin",
        role: Role.FARMER,
      },
    }),
  ]);

  await Promise.all(
    [
      { email: "lea.glane@example.com", firstName: "Léa", lastName: "Bernard" },
      { email: "karim.panier@example.com", firstName: "Karim", lastName: "Haddad" },
    ].map((g) =>
      prisma.user.upsert({
        where: { email: g.email },
        update: {},
        create: { ...g, passwordHash: FAKE_PASSWORD_HASH, role: Role.GLEANER },
      }),
    ),
  );

  await prisma.harvest.deleteMany();

  await prisma.harvest.createMany({
    data: [
      {
        title: "Pommes de terre restées après récolte mécanique",
        crop: "Pommes de terre",
        description: "Environ 2 rangs non ramassés par la machine. Tubercules de petite taille, parfaits pour la cuisine.",
        estimatedQuantity: 800,
        unit: QuantityUnit.KG,
        latitude: 50.6011,
        longitude: 3.1532,
        city: "Villeneuve-d'Ascq",
        availableFrom: inDays(1),
        availableUntil: inDays(7),
        maxGleaners: 15,
        accessConditions: "Bottes conseillées. Se garer le long du chemin communal.",
        status: HarvestStatus.PUBLISHED,
        farmerId: marie.id,
      },
      {
        title: "Courgettes trop grosses pour la vente",
        crop: "Courgettes",
        estimatedQuantity: 40,
        unit: QuantityUnit.CRATE,
        latitude: 50.6532,
        longitude: 2.9811,
        city: "Lomme",
        availableFrom: inDays(0),
        availableUntil: inDays(3),
        maxGleaners: 6,
        accessConditions: "Apporter vos cagettes et un couteau.",
        status: HarvestStatus.PUBLISHED,
        farmerId: marie.id,
      },
      {
        title: "Fin de saison — carottes",
        crop: "Carottes",
        estimatedQuantity: 1.2,
        unit: QuantityUnit.TONNE,
        latitude: 50.5689,
        longitude: 3.0402,
        city: "Seclin",
        availableFrom: inDays(5),
        availableUntil: inDays(12),
        maxGleaners: 20,
        status: HarvestStatus.PUBLISHED,
        farmerId: paul.id,
      },
      {
        title: "Pommes tombées au verger",
        crop: "Pommes",
        description: "Pommes au sol, idéales pour compote ou jus.",
        estimatedQuantity: 300,
        unit: QuantityUnit.KG,
        latitude: 50.6921,
        longitude: 3.1789,
        city: "Roubaix",
        availableFrom: inDays(-10),
        availableUntil: inDays(-3),
        maxGleaners: 8,
        status: HarvestStatus.CLOSED,
        farmerId: paul.id,
      },
      {
        title: "Choux-fleurs (brouillon)",
        crop: "Choux-fleurs",
        estimatedQuantity: 150,
        unit: QuantityUnit.KG,
        latitude: 50.6205,
        longitude: 3.2401,
        city: "Hem",
        availableFrom: inDays(10),
        availableUntil: inDays(14),
        maxGleaners: 5,
        status: HarvestStatus.DRAFT,
        farmerId: marie.id,
      },
    ],
  });

  // TODO: À implémenter par le développeur (GLAN-005) — enrichir le seed
  // (plus de cultures, une collecte FULL, des surplus dans d'autres régions...).

  const count = await prisma.harvest.count();
  console.log(`✅ Seed terminé : 4 utilisateurs, ${count} surplus.`);
}

main()
  .catch((err) => {
    console.error("❌ Erreur pendant le seed :", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
