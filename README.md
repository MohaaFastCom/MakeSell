# Lancer en local
npm install
cp .env.example .env.local   # puis remplir les clés
npm run dev
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Supabase
Exécuter supabase/schema.sql. Auth > URL Configuration : autoriser <votre domaine>/dashboard

# Vercel
Ces fichiers vont à la racine du dépôt (Root Directory : ./).
Ajouter les variables de .env.example dans Settings > Environment Variables, puis redéployer.
Webhook Stripe : https://<votre domaine>/api/webhooks/stripe
  événements : checkout.session.completed, checkout.session.async_payment_succeeded
