# Journal des décisions

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-014 | 0.1 | Brouillon | 2026-10-22 | Référent technique |

Une décision technique ou fonctionnelle structurante est consignée ici. Format : contexte → décision → conséquences.

## D-001 : Projet « bac à sable » pour la montée en compétences
- **Contexte** : des salariés disponibles entre deux missions doivent progresser sur des stacks réelles.
- **Décision** : un projet open-source dont le squelette fonctionne de bout en bout, et dont les fonctionnalités manquantes sont des tickets repérés dans le code par `TODO … (GLAN-0xx)`.
- **Conséquences** : chaque ticket est autonome, relu en Pull Request ; le backlog est la source de vérité.

## D-002 : Stack Next.js, Express, Prisma, PostgreSQL/PostGIS
- **Contexte** : stack courante du marché, typée de bout en bout.
- **Décision** : Next.js 14 (App Router) pour le front, Express 4 avec TypeScript et zod pour l'API, Prisma sur PostgreSQL 16 avec PostGIS.
- **Conséquences** : PostGIS permet la recherche par rayon (GLAN-017) ; deux applications séparées à déployer.

## D-003 : Docker Compose pour l'environnement local
- **Contexte** : éviter que chaque développeur installe base, Node et dépendances.
- **Décision** : tout se lance avec `docker compose up --build`.
- **Conséquences** : Docker Desktop est requis sous Windows (WSL 2) ; une voie « sans Docker » est documentée pour les postes restreints.

## D-004 : Suivi du temps déduit de GitHub
- **Contexte** : il n'est pas possible d'imposer un outil de saisie de temps aux collaborateurs.
- **Décision** : suivre l'avancement par les données GitHub (assignation, commits, revues, fusion) et non par déclaratif.
- **Conséquences** : indicateurs d'activité plutôt que d'heures ; voir [suivi d'équipe](../pilotage/suivi-equipe.md).

## D-005 : Adresse précise visible uniquement des inscrits
- **Contexte** : éviter l'arrivée d'inconnus sur les parcelles (frustration des agriculteurs).
- **Décision** : règle R-08.
- **Conséquences** : la page détail a deux états (avant / après inscription).

## Modèle

```md
## D-0xx : Titre
- **Contexte** :
- **Décision** :
- **Conséquences** :
```
