# PromoTracker

Suivi des promos et remboursements Carrefour (Annecy) : réductions cumulables en carte/rayon, remboursements via applis (Shopmium, La Belle Adresse, Envie de Plus, Coupon Network, Fidme), calcul automatique du prix net final et des économies. Interface pensée mobile/iPad en priorité.

**En ligne :** https://promo-tracker-thomasgzls-projects.vercel.app

## Stack

- [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`)
- [Vite](https://vitejs.dev/)
- [Supabase](https://supabase.com/) (Postgres via REST/PostgREST) pour la synchronisation, avec repli automatique sur `localStorage` si hors ligne
- Déploiement [Vercel](https://vercel.com/), auto-déployé à chaque push sur `main`

Pas de framework CSS ni de librairie de composants : le design system (tokens, animations, responsive) vit entièrement dans [`src/style.css`](src/style.css).

## Démarrer en local

```bash
npm install
cp .env.example .env.local   # renseigner les clés Supabase (voir plus bas)
npm run dev                  # http://localhost:5173
```

Autres commandes :

```bash
npm run build      # build de prod dans dist/
npm run preview    # sert le build de prod en local
```

## Variables d'environnement

Définies dans `.env.local` (jamais commité) et répliquées dans les réglages du projet Vercel (production/preview/development) :

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé anonyme publique Supabase (protection des données via RLS côté Supabase, pas via la clé) |

Voir `.env.example` pour le gabarit.

## Structure du projet

```
src/
  main.js, App.vue, style.css        # entrée, layout racine, design system
  constants/promo.js                 # plateformes, types de réduction, statuts
  utils/
    format.js                        # formatage € (fr-FR)
    promoCalc.js                     # calcul prix promo, cashback, prix net, gains
  services/supabase.js               # fetch/save vers Supabase (REST)
  composables/usePromoStore.js       # état partagé : items, filtres, stats, CRUD, sync
  components/
    AppHeader.vue, StatsBar.vue      # en-tête + barre de stats
    ProductForm.vue                  # formulaire d'ajout/édition
      form/ProductAutocomplete.vue   # autocomplete nom de produit
      form/CarrefourRows.vue         # lignes de réduction Carrefour (cumulables)
      form/AppliRows.vue             # lignes de remboursement appli (cumulables)
    TabsNav.vue, FilterBar.vue       # onglets En cours/Remboursés, filtres de statut
    PromoList.vue, PromoCard.vue     # liste + carte d'un article en cours
    ArchiveList.vue, ArchiveCard.vue # liste + carte d'un article remboursé (archive)
    cells/                           # blocs d'affichage réutilisés dans les cartes
```

`usePromoStore.js` est un état module-level (pattern "composable-store") : tous les composants qui l'importent partagent le même état réactif, sans dépendance externe type Pinia.

## Logique métier

- Les réductions Carrefour sont cumulables, chacune en `%` **ou** en `€` (carte ou immédiate en rayon). Les `%` s'appliquent d'abord sur le prix initial, puis les `€` sont déduits.
- Les remboursements appli se calculent sur le **prix initial** (pas le prix après réduction Carrefour), en `%` ou en `€`, et sont cumulables entre plateformes.
- Si un bon dépasse le prix après réduction, ou qu'un remboursement dépasse le prix restant, l'article passe en **bénéfice** (badge violet 🎉) plutôt qu'en prix négatif.
- Le détail des calculs est dans [`src/utils/promoCalc.js`](src/utils/promoCalc.js).

## Déploiement

Le repo GitHub est connecté au projet Vercel : **chaque push sur `main` déploie automatiquement en production**, pas d'étape manuelle. Voir [`CLAUDE.md`](CLAUDE.md) pour le détail du workflow.

## À savoir

Le projet Supabase est sur le tier gratuit : il se met en pause après ~1 semaine sans requête. Si le statut de sync affiche "⚠️ Hors ligne (local)" en prod alors que ça marchait avant, vérifier d'abord le dashboard Supabase (bouton *Restore project*) avant de chercher un bug côté code.
