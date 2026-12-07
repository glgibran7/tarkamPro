-- TarkamPro initial database foundation.
-- Reviewed against an empty remote public schema and empty migration history on 2026-12-06.

create extension if not exists pgcrypto with schema extensions;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  system_role text not null default 'user' check (system_role in ('user', 'super_admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizers (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  contact_name text,
  phone text,
  email text,
  address text,
  status text not null default 'active' check (status in ('active', 'suspended')),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.organizer_members (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid not null references public.organizers(id) on delete restrict,
  user_id uuid not null references public.profiles(id) on delete restrict,
  role text not null default 'organizer' check (role in ('organizer')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (organizer_id, user_id),
  unique (organizer_id, id)
);

create table public.organizer_subscriptions (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid not null references public.organizers(id) on delete restrict,
  start_at timestamptz not null,
  expires_at timestamptz not null,
  status text not null default 'active' check (status in ('active', 'expired', 'cancelled')),
  amount numeric(12, 2) check (amount is null or amount >= 0),
  notes text,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  check (expires_at > start_at),
  unique (organizer_id, id)
);

create table public.tournaments (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid not null references public.organizers(id) on delete restrict,
  name text not null check (length(trim(name)) > 0),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text,
  logo_url text,
  banner_url text,
  location text,
  start_date date,
  end_date date,
  timezone text not null default 'Asia/Makassar',
  competition_format text not null default 'group_stage'
    check (competition_format in ('group_stage', 'knockout', 'league', 'group_knockout', 'home_away')),
  status text not null default 'draft'
    check (status in ('draft', 'registration', 'preparation', 'ongoing', 'completed', 'archived')),
  min_players_per_team integer not null default 1 check (min_players_per_team >= 1),
  max_players_per_team integer not null default 23,
  allow_roster_additions boolean not null default false,
  public_status text not null default 'private' check (public_status in ('private', 'published', 'unpublished')),
  registration_start_at timestamptz,
  registration_end_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organizer_id, id),
  check (max_players_per_team >= min_players_per_team),
  check (start_date is null or end_date is null or end_date >= start_date),
  check (registration_start_at is null or registration_end_at is null or registration_end_at >= registration_start_at)
);

