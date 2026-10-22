# Installation du projet sous Windows

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-007 | 0.1 | Brouillon | 2026-10-22 | Référent technique |

## Prérequis
- Windows 10 ou 11
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git pour Windows](https://git-scm.com/download/win) (inclut **Git Bash**) ou GitHub Desktop
- Optionnel : [VS Code](https://code.visualstudio.com/)

## Lancer le projet

1. Démarrez **Docker Desktop** et attendez « Engine running » (icône verte).
2. Récupérez le code et ouvrez un terminal dedans (Git Bash) :
   ```bash
   git clone https://github.com/beezzy-coach/glan-up
   cd glan-up
   ```
3. Créez le fichier de configuration :
   ```bash
   cp .env.example .env
   ```
   (en PowerShell : `copy .env.example .env`)
4. Démarrez tout :
   ```bash
   docker compose up --build
   ```
5. Ouvrez : site http://localhost:3000, API http://localhost:4000/health, Adminer http://localhost:8080.

Pour arrêter : `Ctrl + C` puis `docker compose down` (avec `-v` pour effacer aussi la base).

> Sans Git : sur la page du dépôt, **Code → Download ZIP**, décompressez, puis reprenez à l'étape 3.

## Dépannage

| Symptôme | Cause probable | Solution |
|---|---|---|
| `copy: command not found` dans Git Bash | `copy` est une commande PowerShell | Utiliser `cp` |
| « Virtual Machine Platform » non activée à l'installation de Docker | Fonction Windows désactivée | PowerShell **administrateur** : `wsl --install`, redémarrer, relancer l'installateur |
| `REGDB_E_CLASSNOTREG` | Installation de WSL endommagée | Appuyer sur une touche pour réparer, redémarrer, puis `wsl --update` ; sinon Windows Update |
| Virtualisation impossible | Désactivée dans le BIOS, ou poste restreint | Voir « Sans Docker » ci-dessous, ou demander l'activation au service informatique |
| `port is already allocated` | 3000, 4000 ou 5432 déjà utilisé | Arrêter l'autre service ; pour PostgreSQL, mettre `DB_PORT=5433` dans `.env` |
| La commande ne fait rien | Docker Desktop n'est pas démarré | Le lancer et attendre l'icône verte |

## Sans Docker (alternative)
Prérequis : Node.js 20 LTS et une base PostgreSQL avec l'extension PostGIS (par exemple une base gratuite en ligne chez Neon ou Supabase).

```bash
# backend/.env : DATABASE_URL=postgresql://...
cd backend && npm install && npx prisma migrate deploy && npx prisma db seed && npm run dev
# dans un second terminal
cd frontend && npm install && npm run dev
```

Ne partagez jamais l'adresse de connexion à la base (elle contient le mot de passe) et ne committez jamais le fichier `.env`.
