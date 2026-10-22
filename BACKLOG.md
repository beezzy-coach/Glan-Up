# Backlog Glan'Up

Niveaux : 🟢 débutant · 🟡 intermédiaire · 🔴 avancé. Chaque ticket est repéré dans le code par `TODO … (GLAN-0XX)`.

## GLAN-001 🟡 Authentification
**En tant qu'** utilisateur, **je veux** créer un compte et me connecter **afin de** proposer ou réserver une offre.
- `POST /auth/register` et `POST /auth/login` (mot de passe haché, JWT).
- Middleware d'authentification ; `farmerId` n'est plus fourni par le client (voir `schemas.ts`).
- Seul un utilisateur `FARMER` peut créer une offre.
- Boutons connexion / déconnexion dans l'en-tête.

## GLAN-002 🟢 Formulaire de création d'offre
**En tant qu'** agriculteur, **je veux** saisir un surplus via un formulaire **afin de** le publier.
- Page `/offers/new` avec les champs de l'API, validation côté client.
- Affiche les erreurs renvoyées par l'API (400).
- Redirection vers le détail après création.

## GLAN-003 🟡 Réserver une offre
**En tant que** glaneur, **je veux** m'inscrire sur une offre **afin de** prévenir l'agriculteur de ma venue.
- `POST /offers/:id/reservations` ; une seule réservation par glaneur et par offre (409 sinon).
- Impossible de réserver une offre `CLOSED` ou expirée.
- Bouton « Je viens glaner » sur la page de détail.

## GLAN-004 🟢 Modifier et clôturer une offre
**En tant qu'** agriculteur, **je veux** modifier ou clôturer mon offre.
- `PATCH /offers/:id` et `DELETE /offers/:id` (passe le statut à `CLOSED`).
- Seul le propriétaire peut agir (403 sinon).

## GLAN-005 🟡 Gérer les réservations
**En tant qu'** agriculteur, **je veux** confirmer ou refuser une réservation ; **en tant que** glaneur, **je veux** l'annuler.
- `PATCH /reservations/:id` avec transitions d'état valides uniquement.
- Page « Mes réservations » pour chaque rôle.

## GLAN-006 🔴 Recherche par proximité (PostGIS)
**En tant que** glaneur, **je veux** voir les offres proches de moi.
- Ajouter une colonne `geography(Point, 4326)` et un index GIST (migration Prisma + SQL brut).
- `GET /offers?lat=&lng=&radiusKm=` triées par distance.
- Carte (Leaflet) sur la page `/offers`.

## GLAN-007 🟢 Filtres et pagination
- `GET /offers?product=&page=&pageSize=` avec réponse paginée.
- Contrôles de filtre et pagination côté interface.

## GLAN-008 🟡 Tests d'intégration
- Lancer les tests contre une vraie base PostgreSQL (service Docker dédié).
- Couvrir au minimum : création d'offre, réservation en doublon, accès non autorisé.

## GLAN-009 🟢 Intégration continue
- Workflow GitHub Actions : install, `typecheck`, `test` pour le backend, `typecheck` et `build` pour le frontend.

## GLAN-010 🟡 Notifications e-mail
- Envoyer un e-mail à l'agriculteur lors d'une nouvelle réservation, et au glaneur lors d'une confirmation (SMTP configurable, mailpit en local).

## GLAN-011 🟢 Accessibilité et design
- Navigation clavier, contrastes, libellés de formulaires, responsive mobile.

## GLAN-012 🟡 Avis après glanage
- Le glaneur et l'agriculteur peuvent se noter (1 à 5) une fois la réservation confirmée et la date passée.
