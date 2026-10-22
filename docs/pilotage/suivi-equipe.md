# Suivi d'équipe et pilotage

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-011 | 0.1 | Brouillon | 2026-10-22 | Chef de projet |

Objectif : piloter l'avancement et la montée en compétences des développeurs **sans leur imposer de saisie de temps**.

## 1. Outils
- **Issues** : un ticket = une issue (`GLAN-0xx`), avec niveau, type et estimation en jours (étiquettes).
- **GitHub Projects (vue Board)** : colonnes `Backlog` → `À faire` → `En cours` → `En revue` → `Terminé`.
- **Pull Requests** : une par ticket, relue par un référent avant fusion.

## 2. Étiquettes

| Famille | Étiquettes |
|---|---|
| Niveau | `niveau: débutant`, `niveau: intermédiaire`, `niveau: avancé`, `good first issue` |
| Type | `frontend`, `backend`, `base de données`, `tests`, `devops`, `documentation`, `sécurité` |
| Estimation | `estimation: 1j` … `estimation: 5j` |

## 3. Cycle de vie d'un ticket
1. **Backlog** : prêt, avec critères d'acceptation.
2. **À faire** : le développeur se l'assigne.
3. **En cours** : une branche `glan-0xx-...` existe.
4. **En revue** : Pull Request ouverte, au moins une approbation requise.
5. **Terminé** : Pull Request fusionnée, issue fermée automatiquement (`Closes #n`).

## 4. Indicateurs sans saisie manuelle
Tous sont déduits de ce que GitHub enregistre déjà.

| Indicateur | Source | Lecture |
|---|---|---|
| Durée de réalisation d'un ticket | date d'assignation → fermeture de l'issue | à comparer à l'estimation |
| Jours d'activité par développeur | commits poussés | un ticket assigné sans commit signale un blocage |
| Délai de revue | ouverture de la PR → première revue | goulot d'étranglement éventuel |
| Délai de fusion | ouverture → fusion de la PR | fluidité du flux |
| Retours de revue par PR | commentaires et demandes de modification | progression sur la qualité du code |
| Tickets par niveau terminés | étiquettes | montée en compétences |

**Limites** : ce sont des mesures d'activité, pas des heures travaillées. Les interpréter en équipe, sans en faire un outil de contrôle individuel.

## 5. Rituels proposés
- **Point hebdomadaire (15 min)** : tickets terminés, bloqués, à prendre.
- **Revue de code** : sous 2 jours ouvrés.
- **Rétrospective mensuelle** : ce qui a aidé à progresser, ajustement des estimations.

## 6. Mise en place d'un tableau de bord
Dans GitHub Projects : vue Table groupée par *Assignees*, champs `Status`, `Labels`, `Estimation`. L'onglet **Insights** du projet fournit les courbes d'avancement. Un rapport hebdomadaire automatique (GitHub Action) peut être ajouté si besoin.

## 7. Protection de la branche `main`
Réglages du dépôt → Branches → règle sur `main` : Pull Request obligatoire, 1 approbation minimum, vérifications automatiques (après GLAN-020) réussies avant fusion.
