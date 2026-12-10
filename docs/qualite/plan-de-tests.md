# Plan de tests et recette

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-012 | 0.1 | Brouillon | 2026-10-22 | Référent technique |

## 1. Stratégie

| Niveau | Outil | Périmètre | Quand |
|---|---|---|---|
| Unitaire | Vitest | fonctions utilitaires, validation zod | à chaque Pull Request |
| API | Vitest + Supertest | routes, codes de statut, droits (base simulée) | à chaque Pull Request |
| Intégration | Vitest + base PostgreSQL de test | règles métier avec vraie base (R-03) | GLAN-021 |
| Recette manuelle | cas ci-dessous | parcours utilisateur de bout en bout | avant chaque version |

Commandes : `cd backend && npm test`, `npm run typecheck`, `cd frontend && npm run build`.

## 2. Critères de qualité
- Toute règle métier (`R-xx`) est couverte par au moins un test automatisé.
- La règle R-03 (jamais plus d'inscrits que de places) est testée en concurrence.
- Aucune Pull Request fusionnée avec des tests en échec.

## 3. Cas de recette

| ID | Cas d'usage | Scénario | Résultat attendu |
|---|---|---|---|
| T-01 | UC-02 | Créer un compte avec un email valide | Compte créé, connecté |
| T-02 | UC-02 | Créer un compte avec un email déjà utilisé | Erreur 409, message clair |
| T-03 | UC-02 | Mot de passe de 5 caractères | Erreur 400 sur le champ |
| T-04 | UC-03 | Connexion avec un mauvais mot de passe | « Identifiants invalides » |
| T-05 | UC-06 | Publier un surplus valide | Visible sur `/glanage` |
| T-06 | UC-06 | Date de fin antérieure à la date de début | Erreur 400 |
| T-07 | UC-06 | Brouillon enregistré | Invisible pour les glaneurs |
| T-08 | UC-07 | Modifier le surplus d'un autre agriculteur | Erreur 403 |
| T-09 | UC-01 | Filtrer par culture | Seuls les surplus correspondants |
| T-10 | UC-01 | Ouvrir un identifiant inexistant | 404 « Surplus introuvable » |
| T-11 | UC-04 | S'inscrire avec des places libres | 201, adresse précise visible |
| T-12 | UC-04 | S'inscrire à une collecte complète | Erreur 409 |
| T-13 | UC-04 | S'inscrire deux fois | Erreur 409 |
| T-14 | UC-04 | Deux glaneurs prennent la dernière place simultanément | Un seul réussit |
| T-15 | UC-05 | Annuler une inscription | Surplus `FULL` repasse `PUBLISHED` |
| T-16 | UC-01 | Affichage à 360 px de large | Aucun défilement horizontal |
| T-17 | Sécurité | Réponse de l'API sur un utilisateur | Aucun `passwordHash` renvoyé |

## 4. Suivi de la recette
Chaque cas passe de `À tester` à `OK` ou `KO`. Un cas `KO` donne lieu à une issue étiquetée `bug` qui cite l'identifiant (`T-xx`).
