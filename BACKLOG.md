# Backlog initial — Glan'Up

> Chaque ticket est prêt à être copié dans une **GitHub Issue** : le titre de niveau 3 (`###`) devient le titre de l'issue, le reste devient la description.
> Dans le code, `grep -rn "GLAN-0XX" .` montre les endroits où intervenir.

| Niveau | Pour qui | Tickets |
|---|---|---|
| 🟢 **Good First Issue** | Premiers pas dans le dépôt : une seule couche, peu de fichiers | GLAN-001 → GLAN-007 |
| 🟡 **Medium** | Une fonctionnalité complète, souvent front + back | GLAN-008 → GLAN-015, GLAN-022 |
| 🔴 **Advanced** | Architecture, concurrence, intégrations, DevOps | GLAN-016 → GLAN-021 |

**Ordre conseillé :** GLAN-007 → GLAN-008 → GLAN-009 → GLAN-010 → GLAN-012 → GLAN-018. Le reste peut se faire en parallèle.

### Dépendances principales

```
GLAN-008 (auth API) ──▶ GLAN-015 (auth front) ──▶ GLAN-010 (formulaire surplus)
      │                                              ▲
      ├──▶ GLAN-009 (POST harvest) ─────────────────┘
      ├──▶ GLAN-014 (PATCH/DELETE) ──▶ GLAN-021 (RBAC + tests)
      └──▶ GLAN-018 (réservations) ──▶ GLAN-019 (notifications)
GLAN-007 (GET :id) ──▶ GLAN-012 (page détail)
GLAN-011 (filtres) ──▶ GLAN-017 (rayon PostGIS) ◀── GLAN-016 (carte Leaflet)
```

---

## 🟢 Good First Issues

### [GLAN-001] Créer une page 404 personnalisée

**Labels :** `good first issue` `frontend`

**User Story**
> En tant que **visiteur**, je veux voir une page d'erreur claire quand je me trompe d'URL, afin de retrouver facilement mon chemin.

**Critères d'acceptation**
- [ ] Étant donné une URL inexistante (ex. `/abc`), quand je l'ouvre, alors une page « Oups, ce champ est vide 🌾 » s'affiche.
- [ ] La page contient un lien vers l'accueil et un lien vers `/glanage`.
- [ ] Le Header reste visible.
- [ ] La page est lisible sur mobile (360 px).

**Fichiers concernés :** `frontend/src/app/not-found.tsx` (à créer)
**💡 Indices :** [doc Next.js `not-found`](https://nextjs.org/docs/app/api-reference/file-conventions/not-found).

---

### [GLAN-002] Ajouter un pied de page (Footer)

**Labels :** `good first issue` `frontend`

**User Story**
> En tant que **visiteur**, je veux un pied de page avec des liens utiles, afin de trouver les informations sur le projet.

**Critères d'acceptation**
- [ ] Un composant `Footer` affiche : « À propos », « Charte du glaneur », « Contact », un lien vers le dépôt GitHub et « © Glan'Up <année courante> ».
- [ ] L'année est calculée dynamiquement.
- [ ] Le Footer est présent sur toutes les pages (via `layout.tsx`).
- [ ] Sur mobile, les liens s'affichent en colonne.

**Fichiers concernés :** `frontend/src/components/Footer.tsx` (à créer), `frontend/src/app/layout.tsx`, `frontend/src/app/globals.css`

---

### [GLAN-003] Formater les dates en français

**Labels :** `good first issue` `frontend`

**User Story**
> En tant que **glaneur**, je veux lire les dates de disponibilité en français naturel, afin de comprendre en un coup d'œil quand je peux venir.

**Critères d'acceptation**
- [ ] `formatDateRange("2026-10-22T00:00:00Z", "2026-10-28T00:00:00Z")` renvoie `"du jeu. 22 oct. au mer. 28 oct."`.
- [ ] Si la date de début est aujourd'hui, afficher « Aujourd'hui » ; si c'est demain, « Demain ».
- [ ] Si les deux dates sont identiques, afficher une seule date (« le jeu. 22 oct. »).
- [ ] Utiliser `Intl.DateTimeFormat("fr-FR", ...)`, sans librairie externe.

**Fichiers concernés :** `frontend/src/lib/format.ts`

---

### [GLAN-004] Créer un badge de statut coloré

**Labels :** `good first issue` `frontend`

**User Story**
> En tant qu'**agriculteur**, je veux voir le statut de mes surplus en couleur, afin de repérer immédiatement mes brouillons et mes collectes complètes.

**Critères d'acceptation**
- [ ] Un composant `<StatusBadge status="PUBLISHED" />` affiche le libellé de `STATUS_LABELS`.
- [ ] Couleurs : DRAFT = gris, PUBLISHED = vert, FULL = orange, CLOSED = rouge sombre.
- [ ] Les contrastes respectent WCAG AA (vérifiable sur [webaim.org/resources/contrastchecker](https://webaim.org/resources/contrastchecker/)).
- [ ] `HarvestCard` utilise ce composant à la place du `<span>` actuel.

**Fichiers concernés :** `frontend/src/components/StatusBadge.tsx` (à créer), `frontend/src/components/HarvestCard.tsx`

---

### [GLAN-005] Enrichir les données de démo (seed)

**Labels :** `good first issue` `database`

**User Story**
> En tant que **développeur**, je veux des données de démo variées, afin de tester l'interface dans des cas réalistes.

**Critères d'acceptation**
- [ ] Au moins 10 surplus publiés supplémentaires, avec au moins 6 cultures différentes.
- [ ] Au moins un surplus `FULL` et un surplus dans une autre région (ex. autour de Nantes).
- [ ] Un troisième agriculteur.
- [ ] `npx prisma db seed` reste idempotent : on peut le relancer sans erreur ni doublon.

**Fichiers concernés :** `backend/prisma/seed.ts`

---

### [GLAN-006] Mettre en place les tests unitaires côté frontend

**Labels :** `good first issue` `frontend` `tests`

**User Story**
> En tant que **développeur**, je veux pouvoir tester les fonctions utilitaires du front, afin d'éviter les régressions.

**Critères d'acceptation**
- [ ] `vitest` est installé dans `frontend/`, avec un script `npm test`.
- [ ] `format.test.ts` teste `formatQuantity` (kg, tonnes, cagettes, séparateur de milliers).
- [ ] Si GLAN-003 est fait, `formatDateRange` est testé (astuce : `vi.useFakeTimers()` pour figer « aujourd'hui »).
- [ ] Le README mentionne la commande.

**Fichiers concernés :** `frontend/package.json`, `frontend/src/lib/format.test.ts` (à créer)
**💡 Indice :** inspirez-vous de `backend/tests/health.test.ts`.

---

### [GLAN-007] API — Récupérer un surplus par son identifiant

**Labels :** `good first issue` `backend`

**User Story**
> En tant que **glaneur**, je veux consulter le détail d'un surplus, afin de décider si je m'y inscris.

**Critères d'acceptation**
- [ ] `GET /api/harvests/:id` renvoie `200` et le surplus, avec `farmer: { id, firstName, lastName }`.
- [ ] Un id inexistant renvoie `404` et `{ "error": "Surplus introuvable" }`.
- [ ] Le `passwordHash` et l'email de l'agriculteur ne sont **jamais** renvoyés.
- [ ] Un test Supertest couvre les deux cas (Prisma mocké, comme dans `health.test.ts`).

**Fichiers concernés :** `backend/src/controllers/harvest.controller.ts` (`getHarvest`), `backend/tests/`
**💡 Indices :** `prisma.harvest.findUnique`, `throw new HttpError(404, ...)` dans un `try/catch` → `next(err)`.

---

## 🟡 Medium

### [GLAN-008] API — Inscription et connexion (bcrypt + JWT)

**Labels :** `medium` `backend` `security`
**Spécifications :** F-01 à F-04, F-07

**User Story**
> En tant que **visiteur**, je veux créer un compte et me connecter, afin d'accéder aux fonctionnalités réservées à mon rôle.

**Critères d'acceptation**
- [ ] `POST /api/auth/register` avec `{ email, password, firstName, lastName, role }` crée l'utilisateur et renvoie `201` + l'utilisateur **sans** `passwordHash`.
- [ ] Email déjà utilisé → `409`. Mot de passe de moins de 8 caractères ou email invalide → `400` (zod).
- [ ] `role` ne peut valoir que `FARMER` ou `GLEANER` : impossible de s'inscrire `ADMIN`.
- [ ] `POST /api/auth/login` renvoie `{ token, user }` ; identifiants faux → `401` avec un message générique.
- [ ] Le JWT contient `{ sub, role }`, est signé avec `env.JWT_SECRET` et expire en 24 h.
- [ ] `requireAuth` (middlewares/auth.ts) vérifie le token et remplit `req.user` ; sans token → `401`.
- [ ] `GET /api/auth/me` renvoie l'utilisateur connecté.
- [ ] Le seed utilise un vrai hash bcrypt (mot de passe de démo documenté dans le README).
- [ ] Tests : inscription OK, doublon, login OK, login KO, `/me` sans token.

**Fichiers concernés :** `backend/src/routes/auth.routes.ts`, `backend/src/middlewares/auth.ts`, `backend/prisma/seed.ts`
**💡 Indices :** `npm i bcrypt jsonwebtoken` + `npm i -D @types/bcrypt @types/jsonwebtoken`. Créez un `controllers/auth.controller.ts` et un `validators/auth.schema.ts`.

---

### [GLAN-009] API — Signaler un surplus

**Labels :** `medium` `backend`
**Dépend de :** GLAN-008 · **Spécifications :** F-10

**User Story**
> En tant qu'**agriculteur**, je veux signaler un surplus via l'API, afin qu'il soit proposé aux glaneurs.

**Critères d'acceptation**
- [ ] `POST /api/harvests` est protégé par `requireAuth` + `requireRole("FARMER")`.
- [ ] Le body est validé avec `createHarvestSchema` ; une erreur renvoie `400` avec le détail par champ.
- [ ] `farmerId` est pris dans `req.user.id`, **jamais** dans le body.
- [ ] Renvoie `201` + le surplus créé.
- [ ] Un glaneur qui appelle la route reçoit `403`.

**Fichiers concernés :** `backend/src/controllers/harvest.controller.ts`, `backend/src/routes/harvest.routes.ts`

---

### [GLAN-010] Frontend — Formulaire « Signaler un surplus »

**Labels :** `medium` `frontend`
**Dépend de :** GLAN-009, GLAN-015 · **Spécifications :** F-10, F-15 · **Maquette :** WIREFRAMES.md §2

**User Story**
> En tant qu'**agriculteur**, je veux remplir un formulaire simple depuis mon téléphone, afin de signaler un surplus en moins de 2 minutes.

**Critères d'acceptation**
- [ ] Le bouton « ➕ Signaler un surplus » du tableau de bord ouvre une modale (ou une page `/agriculteur/nouveau`).
- [ ] Tous les champs de la spécification §4.2 sont présents, avec leurs labels.
- [ ] Les erreurs de validation s'affichent sous chaque champ, avant l'envoi (validation client) et après (erreurs `400` de l'API).
- [ ] Deux boutons : « Enregistrer en brouillon » (`DRAFT`) et « Publier maintenant » (`PUBLISHED`).
- [ ] Après succès, la modale se ferme et le nouveau surplus apparaît dans la liste.
- [ ] Le formulaire est utilisable au clavier seul et sur 360 px de large.
- [ ] La localisation peut être saisie manuellement (lat/lng) en attendant GLAN-016.

**Fichiers concernés :** `frontend/src/app/agriculteur/`, `frontend/src/components/HarvestForm.tsx` (à créer), `frontend/src/lib/api.ts`

---

### [GLAN-011] Filtrer les surplus par culture et par date

**Labels :** `medium` `backend` `frontend`
**Spécifications :** F-22

**User Story**
> En tant que **glaneur**, je veux filtrer les collectes par culture et par date, afin de ne voir que celles qui m'intéressent.

**Critères d'acceptation**
- [ ] API : `GET /api/harvests?crop=pomme` filtre sans tenir compte de la casse et sur une partie du mot (`contains`, `mode: "insensitive"`).
- [ ] API : `?from=2026-10-22&to=2026-10-30` renvoie les surplus dont la fenêtre de disponibilité **chevauche** cette période.
- [ ] API : les paramètres sont validés par `listHarvestsQuerySchema` (date invalide → `400`).
- [ ] Front : les filtres de `/glanage` sont activés et se reflètent dans l'URL (`?crop=...`), si bien qu'on peut partager le lien.
- [ ] Front : un bouton « Réinitialiser » vide les filtres.
- [ ] Les surplus expirés (`availableUntil` < maintenant) sont exclus par défaut (règle R-02).

**Fichiers concernés :** `backend/src/validators/harvest.schema.ts`, `backend/src/controllers/harvest.controller.ts`, `frontend/src/app/glanage/page.tsx`, `frontend/src/lib/api.ts`

---

### [GLAN-012] Page détail d'un surplus

**Labels :** `medium` `frontend`
**Dépend de :** GLAN-007 · **Spécifications :** F-24 · **Maquette :** WIREFRAMES.md §3

**User Story**
> En tant que **glaneur**, je veux voir toutes les informations d'une collecte sur une page dédiée, afin de préparer ma venue.

**Critères d'acceptation**
- [ ] La route `/glanage/[id]` affiche titre, culture, quantité, dates, commune, places, conditions d'accès et description.
- [ ] Les `HarvestCard` de la recherche et de l'accueil sont cliquables vers cette page.
- [ ] Un id inexistant affiche la page 404 (`notFound()`).
- [ ] La page a un `<title>` dynamique (`generateMetadata`).
- [ ] Un lien « ← Retour à la recherche » conserve les filtres.

**Fichiers concernés :** `frontend/src/app/glanage/[id]/page.tsx` (à créer), `frontend/src/lib/api.ts`, `frontend/src/components/HarvestCard.tsx`

---

### [GLAN-013] Paginer la liste des surplus

**Labels :** `medium` `backend` `frontend`

**User Story**
> En tant que **glaneur**, je veux une liste paginée, afin que la page reste rapide même avec des centaines de collectes.

**Critères d'acceptation**
- [ ] API : `?page=1&pageSize=20` (valeurs par défaut ; `pageSize` maximum 100).
- [ ] La réponse devient `{ data, count, page, pageSize, totalPages }` ; `count` est le total, pas la taille de la page.
- [ ] Front : boutons « Précédent / Suivant » et indication « page 2 / 5 », synchronisés avec l'URL.
- [ ] Le type `ListResponse` du front est mis à jour.

**Fichiers concernés :** `backend/src/controllers/harvest.controller.ts`, `backend/src/validators/harvest.schema.ts`, `frontend/src/types/harvest.ts`, `frontend/src/app/glanage/page.tsx`

---

### [GLAN-014] Modifier et supprimer un surplus (contrôle propriétaire)

**Labels :** `medium` `backend` `security`
**Dépend de :** GLAN-008 · **Spécifications :** F-11, F-12

**User Story**
> En tant qu'**agriculteur**, je veux modifier, clôturer ou supprimer mes surplus, et être sûr que personne d'autre ne peut le faire.

**Critères d'acceptation**
- [ ] `PATCH /api/harvests/:id` accepte une mise à jour partielle (validation `createHarvestSchema` partielle) ; renvoie `200`.
- [ ] `DELETE /api/harvests/:id` renvoie `204`.
- [ ] Un agriculteur qui n'est pas propriétaire reçoit `403` ; un `ADMIN` est autorisé.
- [ ] Surplus inexistant → `404`.
- [ ] Le changement de statut vers `CLOSED` est possible via PATCH.
- [ ] Front : boutons « Modifier », « Clôturer », « Supprimer » (avec confirmation) dans le tableau de bord.
- [ ] Tests : propriétaire OK, non-propriétaire 403, admin OK.

**Fichiers concernés :** `backend/src/controllers/harvest.controller.ts`, `frontend/src/app/agriculteur/page.tsx`
**💡 Indice :** `.partial()` ne fonctionne pas directement sur un schéma `.refine()` : exportez le `z.object` de base séparément.

---

### [GLAN-015] Frontend — Connexion, session et espace agriculteur réel

**Labels :** `medium` `frontend` `security`
**Dépend de :** GLAN-008 · **Spécifications :** F-03, F-04, F-13

**User Story**
> En tant qu'**utilisateur**, je veux me connecter et rester connecté, afin d'accéder à mon espace sans ressaisir mon mot de passe.

**Critères d'acceptation**
- [ ] Le formulaire `/connexion` appelle l'API ; les erreurs s'affichent.
- [ ] Le token est conservé : idéalement un cookie `httpOnly` posé par une Route Handler Next.js (expliquez votre choix dans la PR).
- [ ] Le Header affiche « Bonjour <prénom> » et un bouton « Déconnexion » quand l'utilisateur est connecté.
- [ ] `/agriculteur` redirige vers `/connexion` si l'utilisateur n'est pas connecté ou n'est pas `FARMER`.
- [ ] Le tableau de bord affiche les surplus **de l'utilisateur connecté**, brouillons compris, avec un filtre par statut. La simulation `MOCK_CURRENT_FARMER` est retirée.
- [ ] Une page `/inscription` permet de créer un compte.

**Fichiers concernés :** `frontend/src/app/connexion/page.tsx`, `frontend/src/app/agriculteur/page.tsx`, `frontend/src/components/Header.tsx`, `frontend/src/lib/api.ts`, `frontend/src/middleware.ts` (optionnel)

---

### [GLAN-022] Afficher les chiffres clés sur l'accueil

**Labels :** `medium` `backend` `frontend`

**User Story**
> En tant que **visiteur**, je veux voir l'impact de la plateforme (kilos sauvés, collectes, glaneurs), afin d'avoir envie de participer.

**Critères d'acceptation**
- [ ] `GET /api/stats` renvoie `{ totalKg, harvestCount, gleanerCount }`.
- [ ] `totalKg` convertit les unités (1 t = 1000 kg ; 1 cagette ≈ 10 kg, constante documentée).
- [ ] Seuls les surplus `PUBLISHED`, `FULL` et `CLOSED` sont comptés (pas les brouillons).
- [ ] Une section « Chiffres clés » sur l'accueil affiche ces trois valeurs (voir maquette).
- [ ] Test unitaire de la fonction de conversion.

**Fichiers concernés :** `backend/src/routes/stats.routes.ts` (à créer), `frontend/src/app/page.tsx`

---

## 🔴 Advanced

### [GLAN-016] Remplacer la carte simulée par une vraie carte (Leaflet + OpenStreetMap)

**Labels :** `advanced` `frontend`
**Spécifications :** F-21

**User Story**
> En tant que **glaneur**, je veux une vraie carte interactive, afin de situer précisément les collectes par rapport à chez moi.

**Critères d'acceptation**
- [ ] `react-leaflet` affiche les surplus sur des tuiles OpenStreetMap, avec l'attribution obligatoire.
- [ ] Le composant est chargé côté client uniquement (`next/dynamic` avec `ssr: false`) ; aucune erreur `window is not defined`.
- [ ] Le zoom s'ajuste automatiquement pour montrer tous les pins (`fitBounds`).
- [ ] Au clic sur un pin, une popup montre titre, culture, dates et un lien vers le détail.
- [ ] Au survol d'une carte de la liste, le pin correspondant est mis en évidence (état partagé).
- [ ] Un composant `LocationPicker` permet de placer un pin au clic (réutilisé par GLAN-010).
- [ ] Accessibilité : la liste reste l'alternative textuelle complète de la carte.

**Fichiers concernés :** `frontend/src/components/MockMap.tsx` → `HarvestMap.tsx`, `frontend/src/app/glanage/page.tsx`

---

### [GLAN-017] Recherche par rayon avec PostGIS

**Labels :** `advanced` `backend` `database`
**Dépend de :** GLAN-011 · **Spécifications :** F-23

**User Story**
> En tant que **glaneur**, je veux voir les collectes à moins de X km de ma position, afin de choisir celles où je peux me rendre.

**Critères d'acceptation**
- [ ] Une migration ajoute une colonne `location geography(Point, 4326)` à `Harvest`, remplie à partir de lat/lng (trigger SQL ou mise à jour applicative), avec un index GIST.
- [ ] `GET /api/harvests?lat=50.63&lng=3.06&radiusKm=20` renvoie les surplus dans le rayon, triés par distance, avec un champ `distanceKm`.
- [ ] La requête utilise `ST_DWithin` et `ST_Distance` via `prisma.$queryRaw`, **paramétrée** (pas de concaténation : injection SQL).
- [ ] Combinable avec les filtres de GLAN-011.
- [ ] Front : bouton « 📍 Ma position » (Geolocation API) + sélecteur de rayon ; la distance s'affiche sur chaque carte.
- [ ] Test d'intégration avec 3 surplus à 5, 15 et 40 km.

**Fichiers concernés :** `backend/prisma/schema.prisma` (`Unsupported("geography(Point, 4326)")`), nouvelle migration, `backend/src/controllers/harvest.controller.ts`
**💡 Indices :** `npx prisma migrate dev --create-only` pour éditer le SQL à la main. L'extension PostGIS est déjà présente dans l'image Docker.

---

### [GLAN-018] Réserver une place sur une collecte (gestion de la concurrence)

**Labels :** `advanced` `backend` `frontend` `database`
**Dépend de :** GLAN-008, GLAN-012 · **Spécifications :** F-25 à F-27, R-03 à R-06

**User Story**
> En tant que **glaneur**, je veux réserver ma place sur une collecte, afin d'être sûr d'être attendu et qu'il reste quelque chose à glaner.

**Critères d'acceptation**
- [ ] Modèle `Booking` (`harvestId`, `gleanerId`, `status` CONFIRMED|CANCELLED, `createdAt`) avec `@@unique([harvestId, gleanerId])` et une migration.
- [ ] `POST /api/harvests/:id/bookings` (GLEANER uniquement) : `201`, ou `409` s'il n'y a plus de place ou si le glaneur est déjà inscrit.
- [ ] **R-03 :** le nombre de réservations confirmées ne dépasse jamais `maxGleaners`, même avec 20 requêtes simultanées : transaction `Serializable` ou `SELECT ... FOR UPDATE`. Un test le prouve avec `Promise.all`.
- [ ] R-04 : le statut passe à `FULL` quand la dernière place est prise, et revient à `PUBLISHED` après une annulation.
- [ ] `DELETE /api/bookings/:id` : annulation par son auteur uniquement, avant le début de la collecte.
- [ ] `GET /api/bookings/me` : mes réservations à venir.
- [ ] Front : bouton « Je m'inscris » sur la page détail, avec le nombre de places restantes ; page « Mes collectes ».
- [ ] Tableau de bord agriculteur : nombre d'inscrits réel et liste des inscrits (F-14).

**Fichiers concernés :** `backend/prisma/schema.prisma`, `backend/src/routes/booking.routes.ts` (à créer), `frontend/src/app/glanage/[id]/`

---

### [GLAN-019] Notifications e-mail

**Labels :** `advanced` `backend` `devops`
**Dépend de :** GLAN-018 · **Spécifications :** F-28, R-07

**User Story**
> En tant que **glaneur**, je veux recevoir un e-mail de confirmation et un rappel la veille, afin de ne pas oublier ma collecte.

**Critères d'acceptation**
- [ ] Un service `mailer` (Nodemailer) est configurable par variables d'environnement.
- [ ] En développement, les e-mails sont capturés par **Mailpit**, ajouté au `docker-compose.yml` (UI sur `:8025`).
- [ ] E-mail envoyé à l'inscription, à l'annulation, et aux inscrits quand un surplus est supprimé.
- [ ] Rappel J-1 envoyé par une tâche planifiée (`node-cron`), sans doublon si le serveur redémarre.
- [ ] Les envois n'empêchent pas la réponse HTTP : un échec d'envoi est loggé sans faire échouer la réservation.
- [ ] Les gabarits d'e-mail sont en français et en HTML simple, avec une version texte.

---

### [GLAN-020] Intégration continue (GitHub Actions) et images de production

**Labels :** `advanced` `devops`

**User Story**
> En tant que **mainteneur**, je veux que chaque Pull Request soit vérifiée automatiquement, afin de ne jamais fusionner du code cassé.

**Critères d'acceptation**
- [ ] `.github/workflows/ci.yml` se déclenche sur `pull_request` et sur `push` vers `main`.
- [ ] Job backend : `npm ci`, `prisma generate`, `typecheck`, `test`, avec un service Postgres/PostGIS pour les tests d'intégration.
- [ ] Job frontend : `npm ci`, `build`.
- [ ] Cache npm activé ; durée totale < 5 min.
- [ ] Les `Dockerfile` ont une étape de production multi-stage : image légère, utilisateur non-root, `next build` en sortie `standalone`.
- [ ] Badge CI dans le README ; la branche `main` est protégée (CI verte obligatoire).
- [ ] ESLint + Prettier configurés et vérifiés en CI.

---

### [GLAN-021] Contrôle d'accès par rôle (RBAC) et tests d'intégration

**Labels :** `advanced` `backend` `security` `tests`
**Dépend de :** GLAN-008

**User Story**
> En tant que **mainteneur**, je veux des règles d'accès centralisées et testées, afin qu'aucune route ne soit exposée par erreur.

**Critères d'acceptation**
- [ ] `requireRole(...roles)` renvoie `403` si `req.user.role` n'est pas autorisé.
- [ ] Toutes les routes d'écriture sont protégées. Un tableau dans ARCHITECTURE.md liste route × rôle, et un test vérifie chaque ligne.
- [ ] Les tests d'intégration tournent sur une **vraie base de test** (`DATABASE_URL` dédiée, base remise à zéro entre les suites).
- [ ] Une fabrique de données de test (`tests/factories.ts`) crée utilisateurs et surplus en une ligne.
- [ ] Un helper `loginAs(role)` renvoie un token valide pour les tests.
- [ ] Couverture ≥ 80 % sur `controllers/` et `middlewares/` (`vitest --coverage`).

---

## Modèle d'issue (pour en créer de nouvelles)

```markdown
### [GLAN-0XX] Titre court à l'infinitif

**Labels :** `good first issue|medium|advanced` `frontend|backend|database|devops`
**Dépend de :** GLAN-0YY · **Spécifications :** F-xx

**User Story**
> En tant que **<persona>**, je veux **<action>**, afin de **<bénéfice>**.

**Critères d'acceptation**
- [ ] Étant donné <contexte>, quand <action>, alors <résultat attendu>.
- [ ] ...

**Fichiers concernés :** ...
**💡 Indices :** ...
```
