create table leads(slug text primary key, name text not null, category text, city text, phone text, email text, created_at timestamptz default now());
create table generated_sites(slug text primary key references leads, content jsonb not null);
create table unlocks(stripe_session_id text primary key, slug text not null references leads, email text not null, created_at timestamptz default now());
-- RLS sans aucune policy : seul le serveur (service role) lit et écrit.
alter table leads enable row level security;
alter table generated_sites enable row level security;
alter table unlocks enable row level security;
