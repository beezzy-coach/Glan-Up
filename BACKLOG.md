# Backlog Glan'Up

Estimations en jours pour un développeur junior (code, tests et corrections après revue), à ajuster : environ 55 jours au total.

Niveaux : 🟢 débutant · 🟡 intermédiaire · 🔴 avancé. Chaque ticket est repéré dans le code par `TODO … (GLAN-0XX)`.

## GLAN-001 🟡 Authentification
**Estimation** : 4 jour(s)

**En tant qu'** utilisateur, **je veux** créer un compte et me connecter **afin de** proposer ou réserver une offre.
- `POST /auth/register` et `POST /auth/login` (mot de passe haché, JWT).
- Middleware d'authentification ; `farmerId` n'est plus fourni par le client (voir `schemas.ts`).
- Seul un utilisateur `FARMER` peut créer une offre.
- Boutons connexion / déconnexion dans l'en-tête.

## GLAN-002 🟢 Formulaire de création d'offre
**Estimation** : 2 jour(s)

**En tant qu'** agriculteur, **je veux** saisir un surplus via un formulaire **afin de** le publier.
- Page `/offers/new` avec les champs de l'API, validation côté client.
- Affiche les erreurs renvoyées par l'API (400).
- Redirection vers le détail après création.

## GLAN-003 🟡 Réserver une offre
**Estimation** : 3 jour(s)

**En tant que** glaneur, **je veux** m'inscrire sur une offre **afin de** prévenir l'agriculteur de ma venue.
- `POST /offers/:id/reservations` ; une seule réservation par glaneur et par offre (409 sinon).
- Impossible de réserver une offre `CLOSED` ou expirée.
- Bouton « Je viens glaner » sur la page de détail.

## GLAN-004 🟢 Modifier et clôturer une offre
**Estimation** : 2 jour(s)

**En tant qu'** agriculteur, **je veux** modifier ou clôturer mon offre.
- `PATCH /offers/:id` et `DELETE /offers/:id` (passe le statut à `CLOSED`).
- Seul le propriétaire peut agir (403 sinon).

## GLAN-005 🟡 Gérer les réservations
**Estimation** : 3 jour(s)

**En tant qu'** agriculteur, **je veux** confirmer ou refuser une réservation ; **en tant que** glaneur, **je veux** l'annuler.
- `PATCH /reservations/:id` avec transitions d'état valides uniquement.
- Page « Mes réservations » pour chaque rôle.

## GLAN-006 🔴 Recherche par proximité (PostGIS)
**Estimation** : 5 jour(s)

**En tant que** glaneur, **je veux** voir les offres proches de moi.
- Ajouter une colonne `geography(Point, 4326)` et un index GIST (migration Prisma + SQL brut).
- `GET /offers?lat=&lng=&radiusKm=` triées par distance.
- Carte (Leaflet) sur la page `/offers`.

## GLAN-007 🟢 Filtres et pagination
**Estimation** : 2 jour(s)

- `GET /offers?product=&page=&pageSize=` avec réponse paginée.
- Contrôles de filtre et pagination côté interface.

## GLAN-008 🟡 Tests d'intégration
**Estimation** : 3 jour(s)

- Lancer les tests contre une vraie base PostgreSQL (service Docker dédié).
- Couvrir au minimum : création d'offre, réservation en doublon, accès non autorisé.

## GLAN-009 🟢 Intégration continue
**Estimation** : 1 jour(s)

- Workflow GitHub Actions : install, `typecheck`, `test` pour le backend, `typecheck` et `build` pour le frontend.

## GLAN-010 🟡 Notifications e-mail
**Estimation** : 3 jour(s)

- Envoyer un e-mail à l'agriculteur lors d'une nouvelle réservation, et au glaneur lors d'une confirmation (SMTP configurable, mailpit en local).

## GLAN-011 🟢 Accessibilité et design
**Estimation** : 2 jour(s)

- Navigation clavier, contrastes, libellés de formulaires, responsive mobile.

## GLAN-012 🟡 Avis après glanage
**Estimation** : 3 jour(s)

- Le glaneur et l'agriculteur peuvent se noter (1 à 5) une fois la réservation confirmée et la date passée.

## GLAN-013 🟢 Page « Mon profil »
**Estimation** : 2 jour(s)

- Afficher et modifier le nom et l'adresse de l'utilisateur connecté (`GET /me`, `PATCH /me`).
- Afficher ses offres (agriculteur) ou ses réservations (glaneur).

## GLAN-014 🟡 Photos des offres
**Estimation** : 3 jour(s)

- Téléversement d'une ou plusieurs photos par offre (5 Mo max, JPEG/PNG), stockées sur disque en local.
- Affichage dans la liste et le détail.

## GLAN-015 🟢 Gestion centralisée des erreurs
**Estimation** : 1 jour(s)

- Classe d'erreur applicative (`AppError`) et middleware renvoyant un format JSON homogène (`{ error, details? }`).
- Remplacer les `res.status(...)` dispersés dans les routes.

## GLAN-016 🟡 Limitation de débit et sécurité
**Estimation** : 2 jour(s)

- Ajouter `helmet` et un rate limiting (`express-rate-limit`), surtout sur `/auth/*`.
- Restreindre CORS à l'URL du frontend via une variable d'environnement.

## GLAN-017 🟢 Documentation de l'API
**Estimation** : 2 jour(s)

- Générer une spécification OpenAPI (Swagger UI sur `/docs`) à partir des schémas zod.

## GLAN-018 🟡 Expiration automatique des offres
**Estimation** : 2 jour(s)

- Tâche planifiée qui passe en `CLOSED` les offres dont `availableUntil` est dépassée.
- Test unitaire avec une horloge simulée (`vi.useFakeTimers`).

## GLAN-019 🟡 Tests du frontend
**Estimation** : 2 jour(s)

- Mettre en place Vitest + Testing Library côté frontend.
- Tester la liste des offres (cas vide, cas rempli, erreur API).

## GLAN-020 🟢 Internationalisation
**Estimation** : 2 jour(s)

- Préparer le frontend à plusieurs langues (français par défaut, anglais en option) sans texte en dur dans les composants.

## GLAN-021 🔴 Tableau de bord de l'impact
**Estimation** : 4 jour(s)

- Statistiques : kilos glanés, nombre de glaneurs actifs, nombre d'agriculteurs participants (requêtes d'agrégation Prisma).
- Page publique `/impact` avec graphiques.

## GLAN-022 🟢 Déploiement
**Estimation** : 2 jour(s)

- Écrire un guide de déploiement (variables d'environnement, base managée, build des images) dans `docs/DEPLOY.md`.
