# Contribuer à Glan'Up

Bienvenue ! Ce projet est fait pour apprendre : **aucune question n'est bête**, et une PR imparfaite vaut mieux qu'une PR jamais ouverte.

## 1. Choisir un ticket

1. Parcourez les [Issues GitHub](../../issues) (ou [BACKLOG.md](BACKLOG.md)).
2. Commencez par les tickets **`good first issue`** 🟢, puis **`medium`** 🟡, puis **`advanced`** 🔴.
3. Commentez l'issue (« Je prends ! ») pour qu'on vous l'assigne, et éviter que deux personnes travaillent sur la même chose.
4. Cherchez le code concerné : `grep -rn "GLAN-0XX" .` vous montre où intervenir.

## 2. Workflow Git

```bash
git checkout main && git pull
git checkout -b feat/GLAN-007-get-harvest-by-id
# ... codez, testez ...
git add -p                       # relisez ce que vous ajoutez
git commit -m "feat(api): GET /api/harvests/:id (GLAN-007)"
git push -u origin feat/GLAN-007-get-harvest-by-id
```

Puis ouvrez une **Pull Request** vers `main`, avec `Closes #<numéro de l'issue>` dans la description.

### Nommage des branches

`<type>/GLAN-<id>-<description-courte>` — ex. `fix/GLAN-012-detail-404`.

### Messages de commit ([Conventional Commits](https://www.conventionalcommits.org/fr/))

| Type | Usage |
|---|---|
| `feat` | nouvelle fonctionnalité |
| `fix` | correction de bug |
| `docs` | documentation uniquement |
| `test` | ajout / modification de tests |
| `refactor` | réécriture sans changement de comportement |
| `chore` | outillage, dépendances, config |

## 3. Avant d'ouvrir la PR — checklist

- [ ] `cd backend && npm run typecheck && npm test` passe
- [ ] `cd frontend && npm run build` passe
- [ ] J'ai retiré le commentaire `TODO ... (GLAN-0XX)` correspondant au ticket
- [ ] J'ai ajouté au moins un test quand c'est pertinent
- [ ] J'ai mis à jour la doc (README, ARCHITECTURE...) si nécessaire
- [ ] Pas de `console.log` oublié, pas de secret commité

## 4. Revue de code

- Chaque PR doit être relue par **au moins une personne** avant d'être fusionnée.
- Les commentaires portent sur le code, jamais sur la personne. Préférez les questions (« Que se passe-t-il si `id` est vide ? ») aux injonctions.
- Relire le code des autres est aussi formateur qu'écrire le sien : n'hésitez pas à relire même si vous débutez.

## Communication

L'équipe échange dans l'onglet **[Discussions](https://github.com/beezzy-coach/Glan-Up/discussions)** du dépôt, en complément de vos autres outils. Commencez par lire le [message de bienvenue épinglé](https://github.com/beezzy-coach/Glan-Up/discussions/45) et présentez-vous en y répondant.

| Catégorie | Pour quoi faire |
|---|---|
| 📣 Annonces | Informations importantes de l'équipe Beezzy (mainteneurs uniquement) |
| 🙏 Questions techniques | Bloqué sur un ticket ? Posez la question ; la meilleure réponse est marquée comme solution |
| 💬 Entraide | Pair programming, retours d'expérience, coups de main |
| 💡 Idées | Proposer une fonctionnalité avant d'en faire un ticket |
| 🗓️ Points hebdo | Ce qui est fait, ce qui bloque, ce qui arrive |
| 🗳️ Sondages | Votes : choix techniques, priorités, créneaux |

Règles : un sujet = une discussion ; citez le ticket concerné (`GLAN-0XX`) ; un bug ou une tâche va dans les **Issues**, pas dans Discussions ; jamais de secret (`.env`, mots de passe, clés) dans un message.

## 5. Conventions de code

- **TypeScript strict** partout. Évitez `any` ; si vous ne pouvez pas faire autrement, expliquez pourquoi en commentaire.
- Noms de variables et de fonctions **en anglais**, commentaires et docs **en français**.
- Backend : une route → un contrôleur → validation zod → Prisma. Les erreurs passent par `next(err)`.
- Frontend : composants serveur par défaut, `"use client"` uniquement quand il faut de l'état ou des événements.

## Labels GitHub suggérés

`good first issue` · `medium` · `advanced` · `frontend` · `backend` · `database` · `devops` · `documentation` · `bug`
