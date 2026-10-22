# Maquettes (wireframes) — Glan'Up

> Maquettes **basse fidélité** en texte : elles fixent la structure et le contenu, pas le style.
> Pour chaque écran, l'**arbre de composants** indique comment le découper en React. ✅ = existe déjà dans `frontend/src`, 🚧 = à créer (ticket indiqué).

Légende : `[ Bouton ]` · `[____]` champ de saisie · `[▼]` liste déroulante · `( )` bouton radio · `📍` pin de carte.

---

## 1. Page d'accueil — `/`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Connexion│  ← Header
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │              Les surplus des champs, à portée de panier                │  │  ← Hero
│  │   Des agriculteurs signalent ce qui reste après la récolte. Des        │  │
│  │   glaneurs viennent le ramasser. Moins de gaspillage, plus de liens.   │  │
│  │                                                                        │  │
│  │          [ 🧺 Je veux glaner ]     [ 🚜 Je suis agriculteur ]          │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
│                                                                              │
│  Comment ça marche ?                                                         │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐  │
│  │ 1. Signalement       │ │ 2. Inscription       │ │ 3. Glanage           │  │
│  │ L'agriculteur indique│ │ Le glaneur trouve une│ │ Rendez-vous au champ │  │
│  │ culture, quantité... │ │ collecte et réserve  │ │ selon les consignes  │  │
│  └──────────────────────┘ └──────────────────────┘ └──────────────────────┘  │
│                                                                              │
│  Chiffres clés  (GLAN-022)                                                   │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐                    │
│  │  12,4 t        │ │  87            │ │  340           │                    │
│  │  sauvées       │ │  collectes     │ │  glaneurs      │                    │
│  └────────────────┘ └────────────────┘ └────────────────┘                    │
│                                                                              │
│  Derniers surplus signalés                                                   │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌──────────────────────┐  │
│  │ [Pommes de terre]    │ │ [Courgettes]         │ │ [Carottes]           │  │  ← HarvestCard ×3
│  │ Pommes de terre      │ │ Courgettes trop      │ │ Fin de saison —      │  │
│  │ restées après...     │ │ grosses pour...      │ │ carottes             │  │
│  │ 📍 Villeneuve-d'Ascq │ │ 📍 Lomme             │ │ 📍 Seclin            │  │
│  │ ⚖️ 800 kg  👥 15     │ │ ⚖️ 40 cagettes 👥 6  │ │ ⚖️ 1,2 t   👥 20     │  │
│  │ 📅 22 oct. → 28 oct. │ │ 📅 auj. → 24 oct.    │ │ 📅 26 oct. → 2 nov.  │  │
│  └──────────────────────┘ └──────────────────────┘ └──────────────────────┘  │
│                                                                              │
├──────────────────────────────────────────────────────────────────────────────┤
│  À propos · Charte du glaneur · Contact · GitHub        © Glan'Up (GLAN-002) │  ← Footer
└──────────────────────────────────────────────────────────────────────────────┘
```

### Mobile (360 px)

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Les surplus des champs,│
│ à portée de panier     │
│                        │
│ [ 🧺 Je veux glaner  ] │
│ [ 🚜 Je suis agricult.]│
├────────────────────────┤
│ Comment ça marche ?    │
│ ┌────────────────────┐ │
│ │ 1. Signalement     │ │
│ └────────────────────┘ │
│ ┌────────────────────┐ │
│ │ 2. Inscription     │ │
│ └────────────────────┘ │
│ ...                    │
│ Derniers surplus       │
│ ┌────────────────────┐ │
│ │ [Pommes de terre]  │ │
│ │ 📍 Villeneuve-d'A. │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Arbre de composants

```
<RootLayout>                         ✅ app/layout.tsx
├── <Header />                       ✅ components/Header.tsx
├── <HomePage>                       ✅ app/page.tsx (Server Component)
│   ├── <Hero />                     (inline)
│   ├── <HowItWorks />               (inline)
│   ├── <KeyFigures />               🚧 GLAN-022
│   ├── <MockDataNotice />           ✅
│   └── <HarvestCard /> ×3           ✅ components/HarvestCard.tsx
└── <Footer />                       🚧 GLAN-002
```

---

## 2. Tableau de bord agriculteur — `/agriculteur`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Marie ▾│
├──────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  Bonjour Marie 👋                                  [ ➕ Signaler un surplus ] │
│                                                                              │
│  ┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐              │
│  │ 2                │ │ 21               │ │ 9                │              │  ← StatCard ×3
│  │ surplus publiés  │ │ places proposées │ │ glaneurs inscrits│              │
│  └──────────────────┘ └──────────────────┘ └──────────────────┘              │
│                                                                              │
│  Mes surplus     [ Tous ▼ ]  (Brouillons · Publiés · Complets · Clôturés)    │
│  ┌────────────────────────────────────────────────────────────────────────┐  │
│  │ [Pommes de terre]                                       ● Publié       │  │
│  │ Pommes de terre restées après récolte mécanique                        │  │
│  │ 📍 Villeneuve-d'Ascq · ⚖️ 800 kg · 📅 22 → 28 oct. · 👥 6 / 15 inscrits │  │
│  │                         [ Voir inscrits ] [ Modifier ] [ Clôturer ] 🗑  │  │
│  ├────────────────────────────────────────────────────────────────────────┤  │
│  │ [Courgettes]                                            ● Complet      │  │
│  │ Courgettes trop grosses pour la vente                                  │  │
│  │ 📍 Lomme · ⚖️ 40 cagettes · 📅 auj. → 24 oct. · 👥 6 / 6 inscrits       │  │
│  │                         [ Voir inscrits ] [ Modifier ] [ Clôturer ] 🗑  │  │
│  ├────────────────────────────────────────────────────────────────────────┤  │
│  │ [Choux-fleurs]                                          ○ Brouillon    │  │
│  │ Choux-fleurs                                                           │  │
│  │                                      [ Publier ] [ Modifier ]  🗑       │  │
│  └────────────────────────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Modale « Signaler un surplus » (GLAN-010)

```
┌──────────────────────── Signaler un surplus ─────────────────────── ✕ ┐
│                                                                       │
│  Titre *              [___________________________________________]   │
│  Culture *            [ Pommes de terre        ▼]  (ou saisie libre)  │
│  Quantité estimée *   [ 800 ]  [ kg ▼]                                │
│                                                                       │
│  Localisation *       Commune [ Villeneuve-d'Ascq ____________ ]      │
│  ┌─────────────────────────────────────────────┐                      │
│  │          (mini-carte : cliquez pour         │  lat 50.6011          │
│  │           placer le pin 📍)                  │  lng 3.1532           │
│  └─────────────────────────────────────────────┘                      │
│                                                                       │
│  Disponible du *      [ 22/10/2026 ]  au *  [ 28/10/2026 ]            │
│  Glaneurs max *       [ 15 ]                                          │
│  Conditions d'accès   [ Bottes conseillées, se garer au chemin... ]   │
│  Description          [                                           ]   │
│                       [                                           ]   │
│                                                                       │
│  ⚠️ La date de fin doit être postérieure à la date de début.           │  ← erreur zod
│                                                                       │
│            [ Enregistrer en brouillon ]   [ ✔ Publier maintenant ]    │
└───────────────────────────────────────────────────────────────────────┘
```

### Mobile (360 px)

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Bonjour Marie 👋        │
│ [ ➕ Signaler un surplus]│
│ ┌──────┐┌──────┐┌─────┐│
│ │ 2    ││ 21   ││ 9   ││
│ │publ. ││places││insc.││
│ └──────┘└──────┘└─────┘│
│ Mes surplus  [Tous ▼]  │
│ ┌────────────────────┐ │
│ │ Pommes de terre    │ │
│ │ ● Publié · 6/15    │ │
│ │ [Modifier]  [⋯]    │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Arbre de composants

```
<FarmerDashboardPage>                ✅ app/agriculteur/page.tsx (version simulée)
├── <DashboardHeader>                (inline) — bouton "Signaler" désactivé → GLAN-010
├── <StatCard /> ×3                  (inline) — "inscrits" → GLAN-018
├── <StatusFilter />                 🚧 GLAN-015
├── <HarvestCard showStatus />       ✅ + <StatusBadge /> 🚧 GLAN-004
│   └── <HarvestActions />           🚧 GLAN-014
└── <ReportHarvestModal>             🚧 GLAN-010
    ├── <HarvestForm />              🚧 GLAN-010 (validation : createHarvestSchema)
    └── <LocationPicker />           🚧 GLAN-016
```

---

## 3. Recherche de glanage — `/glanage`

### Desktop

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ 🌾 Glan'Up                 Trouver une collecte   Espace agriculteur  Connexion│
├──────────────────────────────────────────────────────────────────────────────┤
│  Trouver une collecte                                                        │
│                                                                              │
│  Culture [ Pommes de terre__ ]  À partir du [ 22/10/2026 ]  Rayon [20 km ▼]  │  ← SearchFilters
│  Autour de [ 📍 Ma position ]                                  [ Filtrer ]   │
│                                                                              │
│  ┌───────────────────────────────────────────┐  3 collectes disponibles      │
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  ┌─────────────────────────┐  │
│  │ ░░░░░░░░░░📍░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  │ [Courgettes]            │  │
│  │ ░░░░░░Courgettes░░░░░░░░░░░░📍░░░░░░░░░░░ │  │ Courgettes trop grosses │  │
│  │ ░░░░░░░░░░░░░░░░░░░░░░Pommes de terre░░░░ │  │ 📍 Lomme · 4 km         │  │  ← HarvestCard
│  │ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░ │  │ 👥 2 places restantes   │  │
│  │ ░░░░░░░░░░░░░░📍░░░░░░░░░░░░░░░░░░░░░░░░░ │  └─────────────────────────┘  │
│  │ ░░░░░░░░░░░░Carottes░░░░░░░░░░░░░░░░░░░░░ │  ┌─────────────────────────┐  │
│  │ ░░░░░░░░░░░░░░░░░░░░░ Carte simulée ░░░░░ │  │ [Pommes de terre]       │  │
│  └───────────────────────────────────────────┘  │ ...                     │  │
│        ← MockMap (→ Leaflet : GLAN-016)         └─────────────────────────┘  │
│                                                 [ ← Préc. ]  1/3 [ Suiv. → ] │  ← GLAN-013
└──────────────────────────────────────────────────────────────────────────────┘
```

Au survol d'une carte de la liste, le pin correspondant est mis en évidence ; au clic sur un pin, une popup affiche le résumé et un lien « Voir le détail » (GLAN-016).

### Mobile (360 px) — onglets Liste / Carte

```
┌────────────────────────┐
│ 🌾 Glan'Up         ☰   │
├────────────────────────┤
│ Trouver une collecte   │
│ [ 🔍 Culture...      ] │
│ [ Filtres (2) ▾ ]      │
│ ┌──────────┬─────────┐ │
│ │ ☰ Liste  │ 🗺 Carte │ │
│ └──────────┴─────────┘ │
│ ┌────────────────────┐ │
│ │ [Courgettes]       │ │
│ │ 📍 Lomme · 4 km    │ │
│ │ 👥 2 places        │ │
│ └────────────────────┘ │
│ ┌────────────────────┐ │
│ │ [Pommes de terre]  │ │
│ └────────────────────┘ │
└────────────────────────┘
```

### Page détail — `/glanage/[id]` (GLAN-012)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│  ← Retour à la recherche                                                     │
│                                                                              │
│  [Pommes de terre]                                            ● Publié       │
│  Pommes de terre restées après récolte mécanique                             │
│  par Marie D. 🧑‍🌾                                                              │
│                                                                              │
│  ┌──────────────────────────────┐   ⚖️ Quantité   ~800 kg                    │
│  │                              │   📅 Quand      du mar. 22 au lun. 28 oct.  │
│  │     (carte centrée 📍)        │   📍 Où         Villeneuve-d'Ascq           │
│  │                              │                (adresse après inscription)│
│  └──────────────────────────────┘   👥 Places     9 / 15 restantes           │
│                                                                              │
│  Conditions d'accès                                                          │
│  Bottes conseillées. Se garer le long du chemin communal.                    │
│                                                                              │
│  Description                                                                 │
│  Environ 2 rangs non ramassés par la machine...                              │
│                                                                              │
│                         [ 🧺 Je m'inscris à cette collecte ]   ← GLAN-018    │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Arbre de composants

```
<GleaningSearchPage>                 ✅ app/glanage/page.tsx
├── <MockDataNotice />               ✅
├── <SearchFilters />                (inline, désactivé) → GLAN-011, GLAN-017
├── <MockMap harvests />             ✅ components/MockMap.tsx → <HarvestMap /> GLAN-016
├── <HarvestList>                    (inline)
│   └── <HarvestCard /> ×n           ✅
└── <Pagination />                   🚧 GLAN-013

<HarvestDetailPage>                  🚧 GLAN-012 — app/glanage/[id]/page.tsx
├── <HarvestHeader />
├── <HarvestMap single />            GLAN-016
├── <HarvestInfo />
└── <BookingButton />                🚧 GLAN-018 (composant client)
```

---

## 4. Connexion — `/connexion`

```
┌────────────────────────────────────┐
│  Connexion                         │
│                                    │
│  Email          [______________]   │
│  Mot de passe   [______________]   │
│                                    │
│  [ Se connecter ]                  │
│                                    │
│  Pas encore de compte ? S'inscrire │  ← GLAN-008 (page /inscription)
└────────────────────────────────────┘
```

Arbre : `<LoginPage>` ✅ (composant client, soumission → GLAN-015).
