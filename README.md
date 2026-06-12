# Cloudflare Worker

Variables à ajouter dans Cloudflare Worker :
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- SPORTS_API_KEY
- VAPID_PUBLIC_KEY
- VAPID_PRIVATE_KEY
- VAPID_SUBJECT=mailto:ton@email.com

Commandes :
```bash
cd workers
npm install
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler secret put SPORTS_API_KEY
npx wrangler secret put VAPID_PUBLIC_KEY
npx wrangler secret put VAPID_PRIVATE_KEY
npx wrangler secret put VAPID_SUBJECT
npm run deploy
```

Routes :
- POST /sync-matches
- POST /sync-live-events
- POST /send-test-notification

Le cron toutes les 5 minutes peut :
- synchroniser les matchs live
- envoyer buts/cartons
- envoyer rappel 15 minutes
- auto-remplir les scores 30 minutes après
