-- Smart Campus Navigation database schema for Supabase
create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'visitor' check (role in ('visitor','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.buildings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text default '',
  map_label text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  description text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.facilities (
  id uuid primary key default gen_random_uuid(),
  building_id uuid not null references public.buildings(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete restrict,
  name text not null,
  description text default '',
  floor text default '',
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'Pending' check (status in ('Pending','In Progress','Resolved')),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$ select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'); $$;

alter table public.profiles enable row level security;
alter table public.buildings enable row level security;
alter table public.categories enable row level security;
alter table public.facilities enable row level security;
alter table public.messages enable row level security;

-- Public users can read campus information. Only admins can change it.
create policy "Public read buildings" on public.buildings for select using (true);
create policy "Admin manage buildings" on public.buildings for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read categories" on public.categories for select using (true);
create policy "Admin manage categories" on public.categories for all using (public.is_admin()) with check (public.is_admin());
create policy "Public read facilities" on public.facilities for select using (true);
create policy "Admin manage facilities" on public.facilities for all using (public.is_admin()) with check (public.is_admin());

create policy "Users read own profile" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Admin manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create policy "Anyone can submit a message" on public.messages for insert with check (true);
create policy "Admins read messages" on public.messages for select using (public.is_admin());
create policy "Admins update messages" on public.messages for update using (public.is_admin()) with check (public.is_admin());
create policy "Admins delete messages" on public.messages for delete using (public.is_admin());

insert into public.buildings(name,description,map_label) values
('Main Hall','Main campus building and student services.','Main Hall'),
('Gym','Sports activities and campus events.','Gym'),
('Annex','Additional offices and learning spaces.','Annex')
on conflict do nothing;
insert into public.categories(name,description) values
('Offices','Administrative and student service offices.'),
('Laboratories','Computer and science laboratories.'),
('Facilities','Shared campus facilities.')
on conflict (name) do nothing;

-- After creating your account in Supabase Auth, promote it:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
-- Create the profile row first if needed:
-- insert into public.profiles(id,full_name,role) values ('YOUR_AUTH_USER_UUID','Campus Admin','admin');
https://abwotoqkxgogpiloejwv.supabase.co
sb_publishable_tfnliUajlBetC1TdBKqmRg_-pZe-ZJw