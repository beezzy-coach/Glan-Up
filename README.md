# 🌾 Glan'Up

> Mettre en relation les **agriculteurs** qui ont des surplus aux champs et les **citoyens-glaneurs** qui viennent les ramasser, pour lutter contre le gaspillage alimentaire.

**Glan'Up est un projet open source** développé ticket après ticket, avec une revue de code systématique.

Le squelette fonctionne déjà de bout en bout (base → API → interface). Les fonctionnalités manquantes sont marquées dans le code par :

```ts
// TODO: À implémenter par le développeur (GLAN-0XX)
```

… et chaque `GLAN-0XX` correspond à une User Story détaillée dans le [backlog du wiki](https://github.com/beezzy-coach/Glan-Up/wiki/Backlog).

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

Toute la documentation du projet vit dans le **[wiki](https://github.com/beezzy-coach/Glan-Up/wiki)**. Chaque membre de l'équipe peut la compléter et la corriger directement, sans passer par une Pull Request (règles dans [CONTRIBUTING.md](CONTRIBUTING.md#documentation-wiki)).

| Page du wiki | Contenu |
|---|---|
| [SPECIFICATIONS.md](SPECIFICATIONS.md) | Cahier des charges fonctionnel : personas, règles métier, périmètre |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Architecture technique, modèle de données, API, arborescence |
| [WIREFRAMES.md](WIREFRAMES.md) | Maquettes texte des écrans principaux et arbre de composants |
| [BACKLOG.md](BACKLOG.md) | User Stories classées par difficulté, prêtes pour GitHub Issues |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Comment prendre un ticket, conventions Git, revue de code |
| [docs/README.md](docs/README.md) | **Documentation (GED)** : registre des documents, guides, spécification détaillée, tests, RGPD |
| [Cahier des charges](https://github.com/beezzy-coach/Glan-Up/wiki/Cahier-des-charges) | Personas, règles métier, périmètre, glossaire |
| [Architecture technique](https://github.com/beezzy-coach/Glan-Up/wiki/Architecture) | Modèle de données, API, arborescence, configuration |
| [Maquettes](https://github.com/beezzy-coach/Glan-Up/wiki/Maquettes) | Maquettes texte des écrans et arbre de composants |
| [Backlog](https://github.com/beezzy-coach/Glan-Up/wiki/Backlog) | User Stories classées par difficulté |
| [Registre documentaire](https://github.com/beezzy-coach/Glan-Up/wiki/Registre-documentaire) | Index complet : guides, spécification détaillée, tests, RGPD, décisions |
| [Contribuer](CONTRIBUTING.md) | Prendre un ticket, workflow Git, revue de code, documentation |

## ✅ Avancement

L'état des fonctionnalités (fait / à faire) est tenu à jour sur la [page d'accueil du wiki](https://github.com/beezzy-coach/Glan-Up/wiki), et le détail ticket par ticket dans les [issues](https://github.com/beezzy-coach/Glan-Up/issues).

## 💬 Communication

L'équipe échange dans **[Discussions](https://github.com/beezzy-coach/Glan-Up/discussions)** (annonces, questions techniques, entraide, idées, points hebdo, sondages). Commencez par le [message de bienvenue](https://github.com/beezzy-coach/Glan-Up/discussions/46) et présentez-vous ! Les règles d'usage sont dans [CONTRIBUTING.md](CONTRIBUTING.md).

## 🤝 Contribuer

Lisez [CONTRIBUTING.md](CONTRIBUTING.md), choisissez un ticket `good first issue` et lancez-vous !

## 📄 Licence

MIT.
