# Architecture technique — Glan'Up

> Ce document décrit **comment** le projet est construit. Pour le **quoi** et le **pourquoi** fonctionnels, voir [SPECIFICATIONS.md](SPECIFICATIONS.md).

## 1. Vue d'ensemble

Glan'Up est une application web classique en **3 tiers** : un frontend Next.js, une API REST Express, une base PostgreSQL/PostGIS. Les trois tournent dans des conteneurs Docker orchestrés par `docker-compose.yml`.

```mermaid
flowchart LR
    U[👤 Navigateur<br/>agriculteur / glaneur]
    subgraph Docker Compose
        F[frontend<br/>Next.js :3000]
        B[backend<br/>Express :4000]
        D[(db<br/>PostgreSQL 16 + PostGIS :5432)]
        A[adminer :8080]
    end
    U -- HTML / RSC --> F
    U -- fetch JSON<br/>composants client --> B
    F -- fetch JSON<br/>composants serveur --> B
    B -- Prisma ORM --> D
    A -.-> D
```

Version texte, si Mermaid ne s'affiche pas :

```
 Navigateur ──HTTP──▶ frontend (Next.js :3000) ──HTTP/JSON──▶ backend (Express :4000) ──SQL──▶ db (Postgres+PostGIS)
     │                                                              ▲
     └──────────────── fetch JSON (composants client) ──────────────┘
```

### Points d'attention

- **Deux URLs pour l'API.** Un composant **serveur** Next.js tourne *dans* le conteneur `frontend` : il joint l'API via `http://backend:4000` (`API_URL_INTERNAL`). Un composant **client** tourne *dans le navigateur* : il passe par `http://localhost:4000` (`NEXT_PUBLIC_API_URL`). Voir `frontend/src/lib/api.ts`.
- **Mode dégradé.** Si l'API ne répond pas, `fetchHarvests()` renvoie des données factices (`frontend/src/lib/mockData.ts`) et l'UI affiche un bandeau. Le front reste ainsi développable seul.

## 2. Choix techniques

Les choix privilégient **la valeur pédagogique** et la proximité avec ce qu'on trouve en entreprise.

| Choix | Pourquoi | Alternative écartée |
|---|---|---|
| **TypeScript partout** | Un seul langage du front au back ; le typage guide les débutants et sert de documentation. | FastAPI (Python) : excellent, mais deux langages dans le dépôt. |
| **Next.js App Router** | Standard actuel de React ; permet de découvrir composants serveur et client. | SPA Vite + React : plus simple, mais moins représentatif. |
| **Express 4** | Minimaliste, explicite, énormément de ressources d'apprentissage. | NestJS : trop de « magie » pour débuter. |
| **Prisma** | Schéma lisible, migrations versionnées, client typé, Prisma Studio. | TypeORM / SQL brut. |
| **PostgreSQL + PostGIS** | Relationnel solide **et** requêtes géographiques (« surplus à moins de 20 km »). | MongoDB + index 2dsphere. |
| **zod** | Validation des entrées *et* des variables d'environnement, avec inférence de types. | Joi, class-validator. |
| **Vitest + Supertest** | Rapide, compatible TS sans configuration, tests d'API sans ouvrir de port. | Jest. |
| **CSS natif** | Zéro configuration ; l'équipe pourra adopter Tailwind ou CSS Modules plus tard. | Tailwind. |

## 3. Arborescence

```
glanup/
├── README.md                 # Démarrage rapide
├── CONTRIBUTING.md           # Workflow Git, conventions, revue
├── ARCHITECTURE.md           # ← vous êtes ici
├── SPECIFICATIONS.md         # Cahier des charges fonctionnel
├── WIREFRAMES.md             # Maquettes texte
├── BACKLOG.md                # User Stories (GLAN-001 … GLAN-022)
├── docker-compose.yml        # db, backend, frontend, adminer
├── .env.example              # Variables d'environnement (copier en .env)
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── tsconfig.json
│   ├── prisma/
│   │   ├── schema.prisma     # Modèles User, Harvest (+ Booking à venir)
│   │   ├── migrations/       # Migrations SQL versionnées
│   │   └── seed.ts           # Données de démo (idempotent)
│   ├── src/
│   │   ├── index.ts          # Démarrage du serveur HTTP + arrêt propre
│   │   ├── app.ts            # createApp() : middlewares + routes
│   │   ├── config/env.ts     # Variables d'env validées par zod
│   │   ├── lib/
│   │   │   ├── prisma.ts     # Client Prisma singleton
│   │   │   └── httpError.ts  # Erreur HTTP métier (404, 403…)
│   │   ├── middlewares/
│   │   │   ├── auth.ts       # requireAuth / requireRole (TODO)
│   │   │   └── errorHandler.ts
│   │   ├── routes/           # Déclaration des URLs
│   │   ├── controllers/      # Logique des endpoints
│   │   └── validators/       # Schémas zod des entrées
│   └── tests/                # Tests Vitest + Supertest
│
└── frontend/
    ├── Dockerfile
    ├── package.json
    ├── next.config.mjs
    └── src/
        ├── app/              # Routes (App Router) : 1 dossier = 1 URL
        │   ├── layout.tsx    # Gabarit commun (Header)
        │   ├── page.tsx      # /            Accueil
        │   ├── glanage/      # /glanage     Recherche de collectes
        │   ├── agriculteur/  # /agriculteur Tableau de bord
        │   └── connexion/    # /connexion   Formulaire (client)
        ├── components/       # Header, HarvestCard, MockMap, MockDataNotice
        ├── lib/              # api.ts, format.ts, mockData.ts
        └── types/            # Types partagés (Harvest, User…)
```

## 4. Modèle de données

```mermaid
erDiagram
    USER ||--o{ HARVEST : "signale (FARMER)"
    USER ||--o{ BOOKING : "réserve (GLEANER) — GLAN-018"
    HARVEST ||--o{ BOOKING : "reçoit — GLAN-018"

    USER {
        string id PK "cuid"
        string email UK
        string passwordHash "bcrypt"
        string firstName
        string lastName
        enum role "FARMER | GLEANER | ADMIN"
        string phone "nullable"
        datetime createdAt
        datetime updatedAt
    }
    HARVEST {
        string id PK
        string title
        string crop "culture"
        string description "nullable"
        float estimatedQuantity
        enum unit "KG | TONNE | CRATE"
        float latitude
        float longitude
        string address "nullable"
        string city
        datetime availableFrom
        datetime availableUntil
        int maxGleaners
        string accessConditions "nullable"
        enum status "DRAFT | PUBLISHED | FULL | CLOSED"
        string farmerId FK
    }
    BOOKING {
        string id PK
        string harvestId FK
        string gleanerId FK
        enum status "CONFIRMED | CANCELLED"
        datetime createdAt
    }
```

> `BOOKING` n'existe pas encore : c'est l'objet du ticket **GLAN-018**.
> La localisation est stockée en `latitude` / `longitude` (Float). Le ticket **GLAN-017** ajoute une colonne PostGIS `geography(Point, 4326)` pour les recherches par rayon (`ST_DWithin`).

### Cycle de vie d'un surplus

```
 DRAFT ──publier──▶ PUBLISHED ──places épuisées──▶ FULL
   │                   │  ▲                         │
   │                   │  └──── désinscription ─────┘
   └──────────────┬────┘
                  ▼
               CLOSED   (date dépassée ou clôture manuelle)
```

## 5. API REST

Préfixe : `/api`. Format : JSON. Erreurs : `{ "error": "message", "details"?: {...} }`.

| Méthode | URL | Description | Auth | État |
|---|---|---|---|---|
| GET | `/health` | Santé de l'API et de la base | — | ✅ |
| GET | `/api/harvests` | Liste des surplus (`?status=`, `?farmerId=`) | — | ✅ |
| GET | `/api/harvests/:id` | Détail d'un surplus | — | 🚧 GLAN-007 |
| POST | `/api/harvests` | Signaler un surplus | FARMER | 🚧 GLAN-009 |
| PATCH | `/api/harvests/:id` | Modifier son surplus | FARMER propriétaire | 🚧 GLAN-014 |
| DELETE | `/api/harvests/:id` | Supprimer son surplus | FARMER propriétaire | 🚧 GLAN-014 |
| POST | `/api/auth/register` | Inscription | — | 🚧 GLAN-008 |
| POST | `/api/auth/login` | Connexion → JWT | — | 🚧 GLAN-008 |
| GET | `/api/auth/me` | Utilisateur courant | Connecté | 🚧 GLAN-008 |
| POST | `/api/harvests/:id/bookings` | Réserver une place | GLEANER | 🚧 GLAN-018 |
| DELETE | `/api/bookings/:id` | Annuler sa réservation | GLEANER | 🚧 GLAN-018 |

Les endpoints non implémentés renvoient **501 Not Implemented**, avec le numéro de ticket dans le message.

### Codes de statut utilisés

`200` OK · `201` créé · `204` supprimé · `400` données invalides (zod) · `401` non authentifié · `403` interdit · `404` introuvable · `409` conflit (email déjà pris, plus de place) · `500` erreur serveur · `501` pas encore implémenté · `503` base indisponible.

### Cheminement d'une requête (backend)

```
requête ─▶ helmet ─▶ cors ─▶ express.json ─▶ router ─▶ [requireAuth] ─▶ controller ─▶ zod.parse ─▶ prisma
                                                                              │
                                                    erreur ─▶ next(err) ─▶ errorHandler ─▶ JSON {error}
```

## 6. Authentification (cible, GLAN-008 / GLAN-015)

1. `POST /api/auth/login` vérifie le mot de passe (bcrypt) et renvoie un **JWT** signé avec `JWT_SECRET`, contenant `{ sub: userId, role }`, valable 24 h.
2. Le frontend envoie ensuite `Authorization: Bearer <token>`.
3. `requireAuth` vérifie le token et remplit `req.user` ; `requireRole("FARMER")` restreint par rôle.

## 7. Configuration

Toutes les variables sont listées dans [`.env.example`](.env.example) et validées au démarrage du backend par `src/config/env.ts`. **Aucun secret ne doit être commité.**

## 8. Stratégie de tests

| Niveau | Outil | Exemple | État |
|---|---|---|---|
| Unitaire / API avec mocks | Vitest + Supertest, Prisma mocké | `backend/tests/health.test.ts` | ✅ |
| Intégration API + vraie base | Vitest + base de test Docker | — | 🚧 GLAN-021 |
| Unitaire front | Vitest | — | 🚧 GLAN-006 |
| CI | GitHub Actions (typecheck, tests, build) | — | 🚧 GLAN-020 |

## 9. Évolutions envisagées

- Vraie carte interactive (Leaflet + OpenStreetMap) — GLAN-016
- Recherche géographique par rayon (PostGIS) — GLAN-017
- Réservations et gestion des places, avec transactions — GLAN-018
- Notifications e-mail (nouvelle collecte proche, rappel la veille) — GLAN-019
- CI/CD et images Docker de production — GLAN-020
- Plus tard : application mobile (PWA), photos des parcelles (stockage S3), modération admin.
