create extension if not exists pgcrypto;

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  pseudo text not null default 'Utilisateur',
  role text not null default 'user' check (role in ('user','admin')),
  created_at timestamptz default now()
);

create table if not exists matches (
  id text primary key,
  stage text not null,
  group_name text,
  home_team text not null,
  away_team text not null,
  starts_at timestamptz,
  home_score int,
  away_score int,
  status text default 'scheduled',
  payload jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists predictions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  match_id text references matches(id) on delete cascade,
  home_score int not null,
  away_score int not null,
  points int default 0,
  created_at timestamptz default now(),
  unique(user_id, match_id)
);

create table if not exists leagues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id) on delete cascade,
  name text not null,
  invite_code text unique not null default encode(gen_random_bytes(6),'hex'),
  created_at timestamptz default now()
);

create table if not exists league_members (
  league_id uuid references leagues(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key(league_id,user_id)
);

create table if not exists push_subscriptions (
  user_id uuid primary key references profiles(id) on delete cascade,
  subscription jsonb not null,
  enabled boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table profiles enable row level security;
alter table matches enable row level security;
alter table predictions enable row level security;
alter table leagues enable row level security;
alter table league_members enable row level security;
alter table push_subscriptions enable row level security;

create policy "profiles read" on profiles for select using (true);
create policy "own profile update" on profiles for update using (auth.uid() = id);
create policy "own profile insert" on profiles for insert with check (auth.uid() = id);

create policy "matches read" on matches for select using (true);

create policy "predictions own read" on predictions for select using (auth.uid() = user_id);
create policy "predictions own write" on predictions for insert with check (auth.uid() = user_id);
create policy "predictions own update" on predictions for update using (auth.uid() = user_id);

create policy "leagues read" on leagues for select using (true);
create policy "leagues create" on leagues for insert with check (auth.uid() = owner_id);
create policy "leagues owner update" on leagues for update using (auth.uid() = owner_id);

create policy "members read" on league_members for select using (true);
create policy "members join" on league_members for insert with check (auth.uid() = user_id);

create policy "push own" on push_subscriptions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
