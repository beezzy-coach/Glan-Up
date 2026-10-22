# Spécification fonctionnelle détaillée : Glan'Up

| Réf. | Version | Statut | Date | Propriétaire |
|---|---|---|---|---|
| DOC-002 | 0.1 | Brouillon | 2026-10-22 | Chef de projet |

Ce document précise le [cahier des charges](../../SPECIFICATIONS.md) (exigences `F-xx`, règles `R-xx`) sous forme de **cas d'usage**, de **scénarios** et de **règles de validation**. Il sert de base à la recette ([plan de tests](../qualite/plan-de-tests.md)) et aux tickets du [backlog](../../BACKLOG.md).

## 1. Acteurs

| Acteur | Rôle technique | Description |
|---|---|---|
| Visiteur | non connecté | Consulte la liste, la carte et le détail des surplus publiés |
| Agriculteur | `FARMER` | Signale et gère ses surplus |
| Glaneur | `GLEANER` | S'inscrit à des collectes |
| Administrateur | `ADMIN` | Modère annonces et comptes (hors MVP pour l'interface) |

## 2. Vue d'ensemble des cas d'usage

```mermaid
flowchart LR
  V([Visiteur]) --> UC01[UC-01 Consulter les surplus]
  V --> UC02[UC-02 Créer un compte]
  V --> UC03[UC-03 Se connecter]
  G([Glaneur]) --> UC01
  G --> UC04[UC-04 S'inscrire à une collecte]
  G --> UC05[UC-05 Annuler une inscription]
  A([Agriculteur]) --> UC06[UC-06 Signaler un surplus]
  A --> UC07[UC-07 Modifier un surplus]
  A --> UC08[UC-08 Clôturer ou supprimer un surplus]
  A --> UC09[UC-09 Consulter son tableau de bord]
```

## 3. Cas d'usage

### UC-01 Consulter les surplus
- **Acteurs** : visiteur, glaneur. **Exigences** : F-20 à F-24, R-01, R-02. **Tickets** : GLAN-007, 011, 012, 016.
- **Préconditions** : aucune.
- **Scénario nominal**
  1. L'utilisateur ouvre `/glanage`.
  2. Le système affiche les surplus `PUBLISHED` ou `FULL` dont la date de fin n'est pas dépassée, en liste et sur la carte.
  3. L'utilisateur filtre par culture et par période ; la liste est mise à jour.
  4. Il ouvre un surplus ; le détail affiche les informations, les places restantes et le bouton d'inscription.
- **Scénarios alternatifs**
  - *A1* : aucun résultat → message « Aucun surplus ne correspond à votre recherche » et lien pour réinitialiser les filtres.
  - *A2* : identifiant inexistant dans l'URL → page 404 (GLAN-001).
- **Règles** : l'adresse précise et le téléphone de l'agriculteur ne sont **pas** affichés (R-08).

### UC-02 Créer un compte
- **Acteur** : visiteur. **Exigences** : F-01, F-02, F-07. **Ticket** : GLAN-008.
- **Scénario nominal** : le visiteur renseigne rôle, prénom, nom, email, mot de passe, téléphone (facultatif) → le système crée le compte, hache le mot de passe (bcrypt) et connecte l'utilisateur.
- **Alternatifs** : email déjà utilisé → erreur 409 « Un compte existe déjà avec cet email » ; champ invalide → erreur 400 avec le détail par champ.
- **Validation**

| Champ | Règle |
|---|---|
| Email | format valide, unique, insensible à la casse |
| Mot de passe | 8 caractères minimum |
| Prénom, nom | 1 à 80 caractères |
| Téléphone | facultatif, format français ou international |
| Rôle | `FARMER` ou `GLEANER` (jamais `ADMIN` à l'inscription) |

### UC-03 Se connecter
- **Exigences** : F-03, F-04. **Tickets** : GLAN-008, 015.
- **Nominal** : email + mot de passe corrects → jeton JWT valable 24 h, session ouverte.
- **Alternatif** : identifiants invalides → message générique « Identifiants invalides » (aucune indication sur le champ en cause).

### UC-04 S'inscrire à une collecte
- **Acteur** : glaneur connecté. **Exigences** : F-25, R-03 à R-06, R-08. **Ticket** : GLAN-018.
- **Préconditions** : surplus `PUBLISHED` ; le glaneur n'est pas déjà inscrit.
- **Nominal** : le glaneur clique sur « Je m'inscris » → le système crée l'inscription dans une transaction, décrémente les places, affiche l'adresse précise et les conditions d'accès.
- **Alternatifs**
  - *A1* : plus de place → 409 « Cette collecte est complète ».
  - *A2* : déjà inscrit → 409 « Vous êtes déjà inscrit ».
  - *A3* : utilisateur agriculteur → 403.
  - *A4* : non connecté → redirection vers `/connexion`, puis retour sur le surplus.
- **Postcondition** : si la dernière place est prise, le surplus passe à `FULL` (R-04).

```mermaid
sequenceDiagram
  actor G as Glaneur
  participant F as Frontend
  participant A as API
  participant D as Base de données
  G->>F: Clic « Je m'inscris »
  F->>A: POST /api/harvests/:id/bookings (JWT)
  A->>D: Transaction : verrouille le surplus, compte les inscriptions
  alt places disponibles
    A->>D: Crée l'inscription, passe en FULL si dernière place
    A-->>F: 201 + adresse précise
  else complet
    A-->>F: 409 « Cette collecte est complète »
  end
  F-->>G: Confirmation ou message d'erreur
```

### UC-05 Annuler une inscription
- **Exigences** : F-26, R-04. **Ticket** : GLAN-018.
- **Nominal** : le glaneur annule avant le début de la collecte → l'inscription est supprimée ; un surplus `FULL` repasse `PUBLISHED`.
- **Alternatif** : collecte déjà commencée → refus 409.

### UC-06 Signaler un surplus
- **Acteur** : agriculteur connecté. **Exigences** : F-10, F-15. **Tickets** : GLAN-009, 010.
- **Nominal** : l'agriculteur remplit le formulaire (moins de 2 minutes sur mobile) et choisit « Enregistrer en brouillon » ou « Publier ».
- **Validation**

| Champ | Règle |
|---|---|
| Titre | 5 à 120 caractères |
| Culture | obligatoire |
| Description | ≤ 2000 caractères |
| Quantité | > 0 ; unité `KG`, `TONNE` ou `CRATE` |
| Localisation | latitude entre -90 et 90, longitude entre -180 et 180, commune obligatoire |
| Dates | début ≤ fin ; fin dans le futur pour publier |
| Places maximum | entier de 1 à 200 (10 par défaut) |

### UC-07 Modifier un surplus
- **Exigences** : F-11, R-03. **Ticket** : GLAN-014.
- **Règle** : seul le propriétaire peut modifier (403 sinon). Réduire `maxGleaners` en dessous du nombre d'inscrits est refusé.

### UC-08 Clôturer ou supprimer un surplus
- **Exigences** : F-12, R-07. **Ticket** : GLAN-014.
- **Règle** : la suppression d'un surplus avec inscrits demande une confirmation explicite ; les inscrits sont prévenus quand les notifications existent (GLAN-019).

### UC-09 Consulter son tableau de bord
- **Exigences** : F-13, F-14. **Ticket** : GLAN-015.
- **Nominal** : l'agriculteur voit ses surplus par statut et le nombre d'inscrits ; il ouvre un surplus pour voir la liste de ses glaneurs (prénom, téléphone).

## 4. Statuts d'un surplus

```mermaid
stateDiagram-v2
  [*] --> DRAFT
  DRAFT --> PUBLISHED: publier
  PUBLISHED --> FULL: dernière place prise
  FULL --> PUBLISHED: désinscription
  DRAFT --> CLOSED: supprimer ou clôturer
  PUBLISHED --> CLOSED: clôture manuelle ou date dépassée
  FULL --> CLOSED: clôture manuelle ou date dépassée
  CLOSED --> [*]
```

| Statut | Visible des glaneurs | Inscription possible | Modifiable |
|---|---|---|---|
| `DRAFT` | non | non | oui |
| `PUBLISHED` | oui | oui | oui (avec restrictions) |
| `FULL` | oui | non | oui (avec restrictions) |
| `CLOSED` | non | non | non |

## 5. Droits par rôle

| Action | Visiteur | Glaneur | Agriculteur | Admin |
|---|:-:|:-:|:-:|:-:|
| Voir la liste et le détail des surplus publiés | ✅ | ✅ | ✅ | ✅ |
| Voir l'adresse précise d'une collecte | ❌ | si inscrit | si propriétaire | ✅ |
| S'inscrire / annuler | ❌ | ✅ | ❌ | ❌ |
| Créer un surplus | ❌ | ❌ | ✅ | ❌ |
| Modifier / supprimer un surplus | ❌ | ❌ | les siens | ✅ |
| Désactiver un compte | ❌ | ❌ | ❌ | ✅ |

## 6. Messages d'erreur (français)

| Code | Situation | Message |
|---|---|---|
| 400 | Données invalides | « Certaines informations sont invalides » + détail par champ |
| 401 | Non connecté | « Veuillez vous connecter » |
| 403 | Rôle ou propriété insuffisants | « Vous n'avez pas le droit d'effectuer cette action » |
| 404 | Surplus introuvable | « Surplus introuvable » |
| 409 | Email déjà pris / complet / déjà inscrit | message spécifique (voir cas d'usage) |

## 7. Matrice de traçabilité

| Exigence | Cas d'usage | Ticket(s) | Statut |
|---|---|---|---|
| F-01, F-02, F-07 | UC-02 | GLAN-008 | À faire |
| F-03, F-04 | UC-03 | GLAN-008, 015 | À faire |
| F-10, F-15 | UC-06 | GLAN-009, 010 | À faire |
| F-11, F-12 | UC-07, UC-08 | GLAN-014 | À faire |
| F-13, F-14 | UC-09 | GLAN-015 | À faire |
| F-20 | UC-01 | (squelette existant) | Fait |
| F-21 | UC-01 | GLAN-016 | À faire |
| F-22 | UC-01 | GLAN-011 | À faire |
| F-23 | UC-01 | GLAN-017 | À faire |
| F-24 | UC-01 | GLAN-007, 012 | À faire |
| F-25, F-26, F-27 | UC-04, UC-05 | GLAN-018 | À faire |
| F-28, R-07 | UC-08 | GLAN-019 | À faire |

## 8. Points ouverts

- Faut-il valider manuellement l'inscription d'un glaneur, ou l'accepter automatiquement ? (le cahier des charges retient l'inscription automatique)
- Délai de conservation des surplus clos (voir [RGPD](../conformite/rgpd.md)).
- Règle d'anonymisation du glaneur dans la liste visible de l'agriculteur.
