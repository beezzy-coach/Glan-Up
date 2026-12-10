# Contribuer à Glan'Up

Bienvenue ! **Aucune question n'est bête**, et une PR imparfaite vaut mieux qu'une PR jamais ouverte.

## 1. Choisir un ticket

1. Parcourez les [Issues GitHub](../../issues) (ou le [backlog du wiki](https://github.com/beezzy-coach/Glan-Up/wiki/Backlog)).
2. Le niveau est indiqué par la pastille au début du titre : commencez par les tickets 🟢 débutant, puis 🟡 intermédiaire, puis 🔴 avancé.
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
| `docs` | README ou CONTRIBUTING uniquement (le reste de la doc est dans le wiki) |
| `test` | ajout / modification de tests |
| `refactor` | réécriture sans changement de comportement |
| `chore` | outillage, dépendances, config |

## 3. Avant d'ouvrir la PR — checklist

- [ ] `cd backend && npm run typecheck && npm test` passe
- [ ] `cd frontend && npm run build` passe
- [ ] J'ai retiré le commentaire `TODO ... (GLAN-0XX)` correspondant au ticket
- [ ] J'ai ajouté au moins un test quand c'est pertinent
- [ ] J'ai mis à jour la page du [wiki](https://github.com/beezzy-coach/Glan-Up/wiki) concernée si mon ticket change une règle, une route ou un écran
- [ ] Pas de `console.log` oublié, pas de secret commité

## 4. Revue de code

- Chaque PR doit être relue par **au moins une personne** avant d'être fusionnée.
- Les commentaires portent sur le code, jamais sur la personne. Préférez les questions (« Que se passe-t-il si `id` est vide ? ») aux injonctions.
- Relire le code des autres est aussi formateur qu'écrire le sien : n'hésitez pas à relire même si vous débutez.

## Documentation (wiki)

La documentation du projet (cahier des charges, architecture, maquettes, backlog, guides…) vit dans le **[wiki](https://github.com/beezzy-coach/Glan-Up/wiki)**, pas dans des fichiers `.md` du dépôt. Elle se met à jour **indépendamment du code** : pas besoin de branche ni de Pull Request.

- **Modifiez directement** : bouton **Edit** en haut de la page, ou **New Page** pour en créer une.
- **Message de modification obligatoire** (champ *Edit message* en bas de l'éditeur) : dites ce qui change et citez le ticket s'il y en a un. Ex. : `Architecture : ajoute la route GET /api/... (GLAN-0XX)`.
- **Une page = un sujet.** Avant de créer une page, vérifiez qu'elle n'existe pas déjà ; ajoutez toute nouvelle page dans le menu latéral (page `_Sidebar`).
- **Ne supprimez pas** une page ou une section entière sans l'avoir proposé dans **Discussions**.
- **Erreur ?** Chaque page garde son historique (lien *… revisions* sous le titre) : on peut comparer les versions et revenir en arrière.
- Seuls `README.md` et `CONTRIBUTING.md` restent dans le dépôt ; ils se modifient par Pull Request comme le code.

## Communication

L'équipe échange dans l'onglet **[Discussions](https://github.com/beezzy-coach/Glan-Up/discussions)** du dépôt, en complément de vos autres outils. Commencez par lire le [message de bienvenue épinglé](https://github.com/beezzy-coach/Glan-Up/discussions/46) et présentez-vous en y répondant.

| Catégorie | Pour quoi faire |
|---|---|
| 📣 Annonces | Informations importantes de l'équipe (mainteneurs uniquement) |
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

## Étiquettes

Les étiquettes indiquent uniquement les **compétences** mobilisées par un ticket (un ticket peut en avoir plusieurs) :

`frontend` · `backend` · `mobile` · `base de données` · `api & intégration` · `data` · `ia` · `devops` · `cloud` · `cybersécurité` · `tests & qualité` · `ux/ui` · `architecture` · `analyse fonctionnelle` · `gestion de projet` · `documentation`

Le **niveau** est donné par la pastille au début du titre : 🟢 débutant · 🟡 intermédiaire · 🔴 avancé.
