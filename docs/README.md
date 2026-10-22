# 📚 Documentation Glan'Up (GED)

Point d'entrée unique de la documentation du projet. Tout document est un fichier Markdown versionné dans Git : l'historique, la relecture (Pull Request) et la traçabilité sont donc assurés par GitHub.

## Registre des documents

| Réf. | Document | Type | Public | Version | Statut | Propriétaire |
|---|---|---|---|---|---|---|
| DOC-001 | [Cahier des charges](../SPECIFICATIONS.md) | Fonctionnel | Tous | 1.0 | Validé | Chef de projet |
| DOC-002 | [Spécification fonctionnelle détaillée](fonctionnel/specification-fonctionnelle.md) | Fonctionnel | Développeurs, recette | 0.1 | Brouillon | Chef de projet |
| DOC-003 | [Architecture technique](../ARCHITECTURE.md) | Technique | Développeurs | 1.0 | Validé | Référent technique |
| DOC-004 | [Maquettes (wireframes)](../WIREFRAMES.md) | Conception | Développeurs, design | 1.1 | Validé | Référent technique |
| DOC-005 | [Backlog](../BACKLOG.md) | Pilotage | Équipe | vivant | En cours | Chef de projet |
| DOC-006 | [Guide de contribution](../CONTRIBUTING.md) | Processus | Développeurs | 1.0 | Validé | Référent technique |
| DOC-007 | [Installation sous Windows](guides/installation-windows.md) | Guide | Développeurs | 0.1 | Brouillon | Référent technique |
| DOC-008 | [Onboarding développeur](guides/onboarding-developpeur.md) | Guide | Nouveaux arrivants | 0.1 | Brouillon | Référent technique |
| DOC-009 | [Guide utilisateur : agriculteur](guides/guide-agriculteur.md) | Guide utilisateur | Agriculteurs | 0.1 | Brouillon | Chef de projet |
| DOC-010 | [Guide utilisateur : glaneur](guides/guide-glaneur.md) | Guide utilisateur | Glaneurs | 0.1 | Brouillon | Chef de projet |
| DOC-011 | [Suivi d'équipe et pilotage](pilotage/suivi-equipe.md) | Pilotage | Managers | 0.1 | Brouillon | Chef de projet |
| DOC-012 | [Plan de tests et recette](qualite/plan-de-tests.md) | Qualité | Développeurs, recette | 0.1 | Brouillon | Référent technique |
| DOC-013 | [Conformité RGPD](conformite/rgpd.md) | Conformité | Chef de projet, DPO | 0.1 | Brouillon | Chef de projet |
| DOC-014 | [Journal des décisions](decisions/journal-des-decisions.md) | Décisions | Développeurs | vivant | En cours | Référent technique |

## Qui lit quoi ?

| Je suis… | Je commence par… |
|---|---|
| Nouveau développeur | DOC-008, DOC-007, puis DOC-006 et le [backlog](../BACKLOG.md) |
| Manager / chef de projet | DOC-001, DOC-011, DOC-005 |
| Testeur / recette | DOC-002 (cas d'usage), DOC-012 |
| Utilisateur final | DOC-009 ou DOC-010 |

## Règles de gestion documentaire

1. **Un document = un fichier** dans `docs/` (sauf les documents historiques à la racine, listés ci-dessus).
2. **En-tête obligatoire** : référence, version, statut, date, propriétaire.
3. **Statuts** : `Brouillon` → `En relecture` → `Validé` → `Obsolète`.
4. **Versionnage** : numéro `majeur.mineur` dans l'en-tête, historique complet dans Git. Un changement de règle métier incrémente la version majeure.
5. **Modification par Pull Request**, relue par le propriétaire du document. Aucune modification directe sur `main`.
6. **Nommage** : minuscules, tirets, sans accent (`guide-agriculteur.md`).
7. **Référencement croisé** : une exigence est toujours citée par son identifiant (`F-xx`, `R-xx`, `UC-xx`, `GLAN-0xx`).
8. **Revue trimestrielle** : le propriétaire passe son document en revue et met à jour la colonne « Version » de ce registre.

## Modèle d'en-tête

```md
# Titre du document

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-0xx | 0.1 | Brouillon | AAAA-MM-JJ | Nom |
```
