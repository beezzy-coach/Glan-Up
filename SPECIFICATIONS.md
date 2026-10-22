# Cahier des charges fonctionnel — Glan'Up

## 1. Contexte

En France, une part importante de la production agricole reste au champ : légumes hors calibre, rangs oubliés par la récolteuse, fruits tombés, fins de saison non rentables à récolter. Le **glanage**, c'est-à-dire ramasser ce qui reste après la récolte, est une pratique ancienne, encadrée par l'autorisation de l'exploitant.

**Glan'Up** met en relation :
- les **agriculteurs**, qui signalent un surplus disponible sur une parcelle et pendant une période donnée ;
- les **glaneurs** (particuliers, associations, épiceries solidaires), qui trouvent des collectes près de chez eux et s'y inscrivent.

### Objectifs

1. Réduire le gaspillage alimentaire à la source.
2. Offrir aux agriculteurs un moyen **simple et rapide** (moins de 2 minutes, depuis un téléphone) de valoriser leurs surplus.
3. Rendre ces surplus accessibles aux citoyens, en particulier aux publics précaires via les associations.

## 2. Personas

| Persona | Profil | Besoins | Frustrations |
|---|---|---|---|
| 🚜 **Marie, agricultrice** (45 ans) | Maraîchère, 30 ha, peu de temps, utilise surtout son smartphone | Signaler vite un surplus ; contrôler qui vient et quand | Les inconnus qui arrivent sans prévenir ; les formulaires longs |
| 🧺 **Léa, glaneuse** (28 ans) | Étudiante, sensible au gaspillage, se déplace à vélo | Trouver des collectes proches et savoir quoi apporter | Les annonces imprécises ; arriver quand il ne reste plus rien |
| 🤝 **Karim, bénévole associatif** (52 ans) | Coordonne une épicerie solidaire | Repérer de gros volumes ; venir à plusieurs | Pas de visibilité sur les quantités |
| 🛡️ **Admin** | Équipe Glan'Up | Modérer les annonces et les comptes | — |

## 3. Périmètre

### Inclus dans le MVP

- Inscription / connexion avec deux rôles : agriculteur et glaneur.
- Signalement, modification et clôture d'un surplus par un agriculteur.
- Recherche de surplus par un glaneur : liste, carte, filtres.
- Inscription d'un glaneur à une collecte, dans la limite des places.
- Tableau de bord agriculteur.

### Hors MVP (évolutions)

- Messagerie entre agriculteur et glaneurs.
- Photos des parcelles.
- Notation / avis.
- Application mobile native (une PWA est envisageable).
- Paiement ou dons.

## 4. Exigences fonctionnelles

Les identifiants `F-xx` sont référencés dans le [BACKLOG](BACKLOG.md).

### 4.1 Module « Gestion des utilisateurs »

| ID | Exigence | Priorité |
|---|---|---|
| F-01 | Un visiteur peut **créer un compte** en choisissant son rôle (agriculteur ou glaneur) : prénom, nom, email, mot de passe (8 caractères minimum), téléphone (facultatif, conseillé pour les agriculteurs). | Must |
| F-02 | L'email est **unique** ; une tentative de doublon renvoie un message clair. | Must |
| F-03 | Un utilisateur peut **se connecter** avec email et mot de passe. Un échec renvoie un message générique (« identifiants invalides »), sans indiquer quel champ est faux. | Must |
| F-04 | Un utilisateur connecté peut **se déconnecter**. | Must |
| F-05 | Un utilisateur peut **consulter et modifier son profil**. | Should |
| F-06 | Un utilisateur peut **supprimer son compte** (droit à l'effacement, RGPD) ; ses surplus sont alors supprimés. | Should |
| F-07 | Les mots de passe sont stockés **hachés** (bcrypt) ; ils ne sont jamais renvoyés par l'API. | Must |
| F-08 | Un administrateur peut désactiver un compte. | Could |

### 4.2 Module « Signalement des surplus » (agriculteur)

Un **surplus** (`Harvest`) contient :

| Champ | Obligatoire | Règle |
|---|---|---|
| Titre | ✅ | 5 à 120 caractères |
| Culture | ✅ | ex. « Pommes de terre » (liste suggérée + saisie libre) |
| Description | — | ≤ 2000 caractères |
| Quantité estimée + unité | ✅ | > 0 ; unité : kg, tonne, cagette |
| Localisation | ✅ | latitude/longitude (clic sur la carte ou géocodage d'adresse) + commune |
| Fenêtre de disponibilité | ✅ | date de début ≤ date de fin |
| Nombre maximum de glaneurs | ✅ | 1 à 200, 10 par défaut |
| Conditions d'accès | — | ex. « bottes, couteau, se garer au chemin » |
| Statut | ✅ | `DRAFT` à la création, sauf publication immédiate |

| ID | Exigence | Priorité |
|---|---|---|
| F-10 | Un agriculteur peut **créer** un surplus, en brouillon ou publié directement. | Must |
| F-11 | Un agriculteur peut **modifier** ses propres surplus, et seulement les siens. | Must |
| F-12 | Un agriculteur peut **clôturer** ou **supprimer** un de ses surplus. | Must |
| F-13 | Le **tableau de bord** liste ses surplus par statut, avec le nombre d'inscrits pour chacun. | Must |
| F-14 | Un agriculteur voit la **liste des glaneurs inscrits** (prénom, téléphone) à une collecte. | Should |
| F-15 | Le formulaire est **utilisable sur mobile** et peut être rempli en moins de 2 minutes. | Must |

### 4.3 Module « Recherche de glanage » (glaneur)

| ID | Exigence | Priorité |
|---|---|---|
| F-20 | Tout visiteur peut voir la **liste** des surplus **publiés** et non expirés. | Must |
| F-21 | Les surplus sont affichés sur une **carte**, avec un pin par surplus. | Must |
| F-22 | On peut **filtrer** par culture et par période de disponibilité. | Must |
| F-23 | On peut chercher **dans un rayon** autour d'un point (ma position ou une adresse) : 10, 20 ou 50 km. | Should |
| F-24 | La page **détail** d'un surplus affiche toutes les informations, les places restantes et un bouton d'inscription. L'adresse précise n'est visible qu'après inscription. | Must |
| F-25 | Un glaneur connecté peut **s'inscrire** à une collecte s'il reste des places. | Must |
| F-26 | Un glaneur peut **annuler** son inscription jusqu'au début de la collecte. | Must |
| F-27 | Un glaneur voit la liste de **ses inscriptions** à venir. | Should |
| F-28 | Un glaneur reçoit une **notification** (e-mail) la veille de la collecte. | Could |

## 5. Règles métier

| ID | Règle |
|---|---|
| R-01 | Seuls les surplus `PUBLISHED` ou `FULL` sont visibles des glaneurs ; un `DRAFT` n'est visible que de son auteur. |
| R-02 | Un surplus dont `availableUntil` est dépassée est considéré comme `CLOSED` et n'apparaît plus dans la recherche. |
| R-03 | Le nombre d'inscriptions confirmées ne peut **jamais** dépasser `maxGleaners`, même si deux glaneurs s'inscrivent à la même seconde : utiliser une transaction. |
| R-04 | Quand la dernière place est prise, le statut passe à `FULL`. Une annulation le fait revenir à `PUBLISHED`. |
| R-05 | Un glaneur ne peut s'inscrire qu'**une fois** à une même collecte. |
| R-06 | Un agriculteur ne peut pas s'inscrire à une collecte (rôle `FARMER`). |
| R-07 | Supprimer un surplus qui a des inscrits nécessite une confirmation ; les inscrits sont prévenus (lorsque les notifications existent). |
| R-08 | Pas de glanage sans inscription : l'adresse précise et le téléphone de l'agriculteur ne sont communiqués qu'aux inscrits. |

## 6. Exigences non fonctionnelles

| Domaine | Exigence |
|---|---|
| **Mobile first** | Tous les écrans sont utilisables dès 360 px de large. |
| **Accessibilité** | Viser le niveau RGAA / WCAG 2.1 AA : contrastes, labels de formulaires, navigation au clavier, `alt` sur les images, carte doublée d'une liste. |
| **Performance** | Liste des surplus en moins de 1 s pour 1 000 surplus ; pagination côté API. |
| **Sécurité** | Mots de passe bcrypt, JWT signé, validation de toutes les entrées (zod), en-têtes `helmet`, CORS restreint, contrôle d'appartenance sur chaque modification. |
| **RGPD** | Données minimales, suppression de compte, aucune donnée personnelle dans les logs. |
| **Qualité** | TypeScript strict ; tests sur les règles métier critiques (R-03 en particulier). |
| **Langue** | Interface en français ; code (noms) en anglais. |

## 7. Glossaire

| Terme | Définition |
|---|---|
| **Glanage** | Ramasser ce qui reste au champ après la récolte, avec l'accord de l'exploitant. |
| **Surplus / Harvest** | Une annonce de produits disponibles au glanage sur une parcelle et une période données. |
| **Collecte** | La session de glanage elle-même (synonyme de surplus publié, côté glaneur). |
| **Inscription / Booking** | La réservation d'une place par un glaneur sur une collecte. |
