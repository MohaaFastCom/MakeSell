npx create-next-app@latest buildsell --ts --tailwind --app --eslint --no-src-dir --import-alias "@/*"
Copier ces fichiers dedans (ne pas écraser app/blog), puis :
npm i cobe@^0.6.3 @supabase/supabase-js stripe
cp .env.example .env.local ; exécuter supabase/schema.sql
stripe listen --forward-to localhost:3000/api/webhooks/stripe
npm run dev
Supabase > Auth > URL : autoriser http://localhost:3000/dashboard
