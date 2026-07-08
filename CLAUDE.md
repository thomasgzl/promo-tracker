# PromoTracker

App Vue 3 (Composition API) + Vite qui suit les promos/remboursements Carrefour, avec sync Supabase (fallback localStorage si hors ligne).

## Déploiement

Le repo GitHub (`https://github.com/thomasgzl/promo-tracker`) est connecté au projet Vercel (`thomasgzls-projects/promo-tracker`). **Chaque push sur `main` déclenche automatiquement un déploiement en production.**

Donc après toute modification demandée par l'utilisateur sur ce projet : commit + `git push origin main` directement, sans attendre une confirmation séparée pour le déploiement — c'est le comportement attendu, pas besoin de repasser par `vercel --prod` en CLI.

Variables d'environnement (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) déjà configurées dans Vercel (production/preview/development) — pas besoin d'y retoucher sauf si les identifiants Supabase changent.

## Gotcha connu

Le projet Supabase est sur le tier gratuit : il se met en pause après ~1 semaine d'inactivité. Si le statut de sync affiche "Hors ligne (local)" en prod, avant de chercher un bug côté code, vérifier d'abord si le projet Supabase est en pause (dashboard supabase.com → bouton "Restore project").
