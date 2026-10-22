# Onboarding développeur

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-008 | 0.1 | Brouillon | 2026-10-22 | Référent technique |

Ce parcours est conçu pour un développeur qui découvre la stack (TypeScript, Next.js, Express, Prisma, PostgreSQL) et dispose de temps entre deux missions.

## Jour 1 : installer et comprendre
- [ ] Suivre l'[installation](installation-windows.md) et voir le site sur http://localhost:3000.
- [ ] Lire le [cahier des charges](../../SPECIFICATIONS.md) (sections 1 à 3) et l'[architecture](../../ARCHITECTURE.md) (sections 1 à 4).
- [ ] Parcourir le code : `grep -rn "GLAN-0" .` montre où intervenir.
- [ ] Lancer `cd backend && npm test`.

## Jour 2 : un premier ticket
- [ ] Choisir un ticket 🟢 (étiquette `good first issue`) dans les [issues](https://github.com/beezzy-coach/glan-up/issues) et se l'assigner.
- [ ] Créer sa branche : `git checkout -b glan-001-page-404`.
- [ ] Coder, tester, respecter la checklist de [CONTRIBUTING](../../CONTRIBUTING.md).
- [ ] Ouvrir une Pull Request et demander une revue.

## Semaine 1 et suivantes
- [ ] Corriger les retours de revue (c'est la partie la plus formatrice).
- [ ] Enchaîner avec un ticket 🟡 une fois le premier fusionné.
- [ ] Relire au moins une Pull Request d'un collègue.

## Où chercher de l'aide
1. Les indices **💡** dans le ticket.
2. Le [journal des décisions](../decisions/journal-des-decisions.md) pour comprendre pourquoi un choix a été fait.
3. Le référent technique, via un commentaire dans l'issue.

## Documentation externe utile
[Next.js](https://nextjs.org/docs) · [Express](https://expressjs.com/) · [Prisma](https://www.prisma.io/docs) · [zod](https://zod.dev/) · [Vitest](https://vitest.dev/) · [PostGIS](https://postgis.net/documentation/)

## Compétences visées par ticket

| Niveau | Compétences travaillées |
|---|---|
| 🟢 | Git/GitHub, composants React, routes Express, tests simples |
| 🟡 | Authentification, validation zod, API complète, formulaires, état côté client |
| 🔴 | Concurrence et transactions, PostGIS, cartographie, CI/CD, sécurité |
