# 🌾 Glan'Up

Mettre en relation les agriculteurs qui ont des surplus aux champs et les citoyens-glaneurs qui viennent les ramasser, pour lutter contre le gaspillage alimentaire.

Glan'Up est un projet « bac à sable » open-source : son objectif premier est de permettre à des développeurs juniors ou en reconversion de monter en compétences sur un vrai projet full-stack, ticket après ticket, avec revue de code.

Le squelette fonctionne déjà de bout en bout (base → API → interface). Les fonctionnalités manquantes sont marquées dans le code par :

```
// TODO: À implémenter par le développeur (GLAN-0XX)
```

… et chaque `GLAN-0XX` correspond à une User Story détaillée dans [BACKLOG.md](./BACKLOG.md).

## 🧱 Stack

| Couche | Techno |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Backend | Node.js 20, Express 4, TypeScript, zod |
| Base de données | PostgreSQL 16 + PostGIS, ORM Prisma |
| Tests | Vitest + Supertest |
| Infra locale | Docker Compose |

## 🚀 Démarrage rapide

Avec Docker (tout-en-un) :

```bash
cp .env.example .env
docker compose up --build
```

- Frontend : http://localhost:3000
- API : http://localhost:4000 (`/health`, `/offers`)

Sans Docker pour le code (base seule dans Docker) :

```bash
docker compose up -d db
cd backend && npm install && npx prisma db push && npm run seed && npm run dev
cd ../frontend && npm install && npm run dev
```

## 🧪 Tests

```bash
cd backend && npm test
```

## 🗂️ Structure

```
backend/    API Express + Prisma (schéma, seed, routes, tests)
frontend/   Application Next.js
BACKLOG.md  User Stories à réaliser
```

## 🤝 Contribuer

Lisez [CONTRIBUTING.md](./CONTRIBUTING.md), choisissez un ticket dans le backlog, créez une branche `glan-0XX-titre-court` et ouvrez une Pull Request.

## Licence

Voir [LICENSE](./LICENSE).
