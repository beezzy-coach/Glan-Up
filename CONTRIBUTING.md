# Contribuer à Glan'Up

1. Choisissez un ticket `GLAN-0XX` dans [BACKLOG.md](./BACKLOG.md) et annoncez-le (assignation sur l'issue ou message à l'équipe).
2. Créez une branche : `git checkout -b glan-0XX-titre-court`.
3. Retirez le commentaire `TODO … (GLAN-0XX)` concerné quand la fonctionnalité est faite.
4. Ajoutez des tests (Vitest/Supertest côté API) : une PR sans test pour la logique métier sera renvoyée.
5. Lancez `npm test` et `npm run typecheck` dans `backend/`, et `npm run typecheck` dans `frontend/`.
6. Ouvrez une Pull Request qui référence le ticket. Une revue de code est obligatoire avant fusion.

## Conventions
- Commits courts et à l'impératif, préfixés par le ticket : `GLAN-003: réservation d'une offre`.
- Validation des entrées avec zod, jamais de requête SQL concaténée.
- TypeScript strict, pas de `any` en dehors des tests.
