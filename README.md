# 🌾 Glan'Up

> Mettre en relation les **agriculteurs** qui ont des surplus aux champs et les **citoyens-glaneurs** qui viennent les ramasser, pour lutter contre le gaspillage alimentaire.

**Glan'Up est un projet "bac à sable" open-source** : son objectif premier est de permettre à des développeurs juniors ou en reconversion de **monter en compétences sur un vrai projet full-stack**, ticket après ticket, avec revue de code.

Le squelette fonctionne déjà de bout en bout (base → API → interface). Les fonctionnalités manquantes sont marquées dans le code par :

```ts
// TODO: À implémenter par le développeur (GLAN-0XX)
```

… et chaque `GLAN-0XX` correspond à une User Story détaillée dans [BACKLOG.md](BACKLOG.md).

---

## 🧱 Stack

| Couche | Techno |
|---|---|
| Frontend | Next.js 14 (App Router), React 18, TypeScript |
| Backend | Node.js 20, Express 4, TypeScript, zod |
| Base de données | PostgreSQL 16 + PostGIS, ORM Prisma |
| Tests | Vitest + Supertest |
| Infra locale | Docker Compose |

## 🚀 Démarrage rapide

**Prérequis :** [Docker Desktop](https://www.docker.com/products/docker-desktop/) et Git. C'est tout.

```bash
git clone https://github.com/<organisation>/glanup.git
cd glanup
cp .env.example .env
docker compose up --build
```

Puis ouvrir :

| Service | URL |
|---|---|
| 🖥️ Application | http://localhost:3000 |
| 🔌 API — santé | http://localhost:4000/health |
| 🔌 API — surplus | http://localhost:4000/api/harvests |
| 🗄️ Adminer (UI SQL) | http://localhost:8080 — système *PostgreSQL*, serveur `db`, utilisateur/mot de passe/base `glanup` |

Au démarrage, le backend applique les migrations et injecte des **données de démo** (4 utilisateurs, 5 surplus autour de Lille).

### Sans Docker (optionnel)

```bash
# Terminal 1 — base de données seule
docker compose up db

# Terminal 2 — backend
cd backend
npm install
npx prisma migrate deploy && npx prisma db seed
npm run dev

# Terminal 3 — frontend
cd frontend
npm install
npm run dev
```

> 💡 Si l'API n'est pas joignable, le frontend affiche des **données factices** (avec un bandeau d'avertissement) : vous pouvez travailler sur l'UI seule.

### Commandes utiles

```bash
cd backend && npm test            # tests de l'API
cd backend && npm run typecheck   # vérification TypeScript
cd backend && npx prisma studio   # explorer la base dans le navigateur
cd frontend && npm run build      # build de production du front
docker compose down -v            # tout arrêter ET effacer la base
```

## 📚 Documentation

| Document | Contenu |
|---|---|
| [SPECIFICATIONS.md](SPECIFICATIONS.md) | Cahier des charges fonctionnel : personas, règles métier, périmètre |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Architecture technique, modèle de données, API, arborescence |
| [WIREFRAMES.md](WIREFRAMES.md) | Maquettes texte des écrans principaux et arbre de composants |
| [BACKLOG.md](BACKLOG.md) | User Stories classées par difficulté, prêtes pour GitHub Issues |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Comment prendre un ticket, conventions Git, revue de code |

## ✅ Ce qui est déjà fait / 🚧 ce qui reste à faire

| Fonctionnalité | État |
|---|---|
| Docker Compose (DB PostGIS, API, front, Adminer) | ✅ |
| `GET /health` avec vérification de la base | ✅ |
| Modèles Prisma `User` et `Harvest` + migration + seed | ✅ |
| `GET /api/harvests` (liste des surplus publiés) | ✅ |
| Pages Accueil, Recherche, Tableau de bord agriculteur, Connexion | ✅ (statiques / partielles) |
| Carte simulée des surplus | ✅ (à remplacer : GLAN-016) |
| Authentification (inscription, connexion, JWT) | 🚧 GLAN-008, GLAN-015 |
| Création / modification de surplus | 🚧 GLAN-009, GLAN-010, GLAN-014 |
| Filtres, pagination, recherche par rayon | 🚧 GLAN-011, GLAN-013, GLAN-017 |
| Réservation de places de glanage | 🚧 GLAN-018 |
| CI GitHub Actions | 🚧 GLAN-020 |

## 💬 Communication

L'équipe échange dans **[Discussions](https://github.com/beezzy-coach/Glan-Up/discussions)** (annonces, questions techniques, entraide, idées, points hebdo, sondages). Commencez par le [message de bienvenue](https://github.com/beezzy-coach/Glan-Up/discussions/45) et présentez-vous ! Les règles d'usage sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

## 🤝 Contribuer

Lisez [CONTRIBUTING.md](CONTRIBUTING.md), choisissez un ticket `good first issue` et lancez-vous !

## 📄 Licence

MIT.
