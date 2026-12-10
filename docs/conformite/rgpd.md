# Conformité RGPD

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-013 | 0.1 | Brouillon | 2026-10-22 | Chef de projet |

> Document de travail, à faire valider par la personne responsable de la protection des données avant toute mise en production avec de vrais utilisateurs.

## 1. Traitements de données personnelles

| Traitement | Données | Finalité | Base légale | Durée de conservation (proposée) |
|---|---|---|---|---|
| Gestion des comptes | nom, prénom, email, téléphone, rôle, mot de passe haché | Authentifier et identifier les utilisateurs | Exécution du service | Durée du compte |
| Annonces de surplus | localisation de la parcelle, coordonnées de contact | Mettre en relation agriculteurs et glaneurs | Exécution du service | Jusqu'à clôture, puis 12 mois |
| Inscriptions aux collectes | identité du glaneur, collecte | Organiser le glanage | Exécution du service | 12 mois après la collecte |
| Notifications e-mail | email | Rappel de collecte | Intérêt légitime / consentement | Durée du compte |

## 2. Principes appliqués
- **Minimisation** : seules les données utiles sont collectées (téléphone facultatif).
- **Confidentialité** : adresse précise et téléphone communiqués uniquement aux inscrits (R-08).
- **Sécurité** : mots de passe hachés (bcrypt), jeton signé, HTTPS en production, variables secrètes hors dépôt.
- **Journaux** : aucune donnée personnelle dans les logs applicatifs.

## 3. Droits des personnes

| Droit | Mise en œuvre |
|---|---|
| Accès, rectification | Page de profil (F-05) |
| Effacement | Suppression de compte (F-06) |
| Portabilité | Export des données sur demande à l'équipe |
| Opposition | Désactivation des notifications |

## 4. À faire avant production
- [ ] Mentions légales et politique de confidentialité sur le site.
- [ ] Désignation d'un contact RGPD.
- [ ] Vérification de la durée de conservation avec le responsable de traitement.
- [ ] Hébergement des données dans l'Union européenne.
