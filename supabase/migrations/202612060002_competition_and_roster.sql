-- TarkamPro Phase 3: competition and roster tables.
-- Remote public schema and migration history were confirmed empty on 2026-12-06.

create table public.competition_groups (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  name text not null check (length(trim(name)) > 0),
  group_order integer not null default 1 check (group_order > 0),
  created_at timestamptz not null default now(),
  unique (tournament_id, name),
  unique (tournament_id, id)
);

create table public.teams (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  name text not null check (length(trim(name)) > 0),
  short_name text,
  logo_url text,
  manager_name text,
  contact_phone text,
  status text not null default 'registered'
    check (status in ('registered', 'approved', 'active', 'eliminated', 'withdrawn')),
  group_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tournament_id, name),
  unique (tournament_id, id),
  constraint teams_group_same_tournament_fk
    foreign key (group_id, tournament_id)
    references public.competition_groups(id, tournament_id) on delete restrict
);

create table public.players (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  full_name text not null check (length(trim(full_name)) > 0),
  date_of_birth date,
  photo_url text,
  identity_number text,
  position text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tournament_id, id)
);

create table public.tournament_rounds (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  name text not null check (length(trim(name)) > 0),
  round_order integer not null check (round_order > 0),
  round_type text not null default 'group_stage',
  status text not null default 'upcoming' check (status in ('upcoming', 'ongoing', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tournament_id, round_order),
  unique (tournament_id, id)
);

create table public.roster_registration_windows (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  round_id uuid,
  name text not null check (length(trim(name)) > 0),
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'scheduled' check (status in ('scheduled', 'open', 'closed', 'cancelled')),
  created_at timestamptz not null default now(),
  check (ends_at > starts_at),
  unique (tournament_id, id),
  constraint roster_window_round_same_tournament_fk
    foreign key (round_id, tournament_id)
    references public.tournament_rounds(id, tournament_id) on delete restrict
);

create table public.team_roster_memberships (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  team_id uuid not null,
  player_id uuid not null,
  jersey_number integer check (jersey_number is null or jersey_number between 0 and 99),
  joined_at timestamptz not null default now(),
  left_at timestamptz,
  status text not null default 'active' check (status in ('active', 'released', 'suspended')),
  exit_reason text,
  created_at timestamptz not null default now(),
  unique (tournament_id, id),
  constraint roster_team_same_tournament_fk
    foreign key (team_id, tournament_id) references public.teams(id, tournament_id) on delete restrict,
  constraint roster_player_same_tournament_fk
    foreign key (player_id, tournament_id) references public.players(id, tournament_id) on delete restrict,
  check (left_at is null or left_at >= joined_at),
  check ((status = 'active' and left_at is null) or status <> 'active')
);

create unique index team_roster_one_active_team_per_player
  on public.team_roster_memberships (tournament_id, player_id) where left_at is null;
create unique index team_roster_active_jersey_unique
  on public.team_roster_memberships (team_id, jersey_number) where left_at is null and jersey_number is not null;

create table public.roster_registration_events (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  team_id uuid not null,
  player_id uuid not null,
  membership_id uuid,
  event_type text not null check (event_type in ('player_added', 'player_released', 'player_suspended', 'player_reactivated', 'jersey_changed', 'registration_rejected')),
  description text,
  performed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint roster_event_team_same_tournament_fk
    foreign key (team_id, tournament_id) references public.teams(id, tournament_id) on delete restrict,
  constraint roster_event_player_same_tournament_fk
    foreign key (player_id, tournament_id) references public.players(id, tournament_id) on delete restrict,
  constraint roster_event_membership_same_tournament_fk
    foreign key (membership_id, tournament_id) references public.team_roster_memberships(id, tournament_id) on delete restrict
);

create table public.competition_group_teams (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  group_id uuid not null,
  team_id uuid not null,
  created_at timestamptz not null default now(),
  unique (group_id, team_id),
  constraint group_team_group_same_tournament_fk
    foreign key (group_id, tournament_id) references public.competition_groups(id, tournament_id) on delete restrict,
  constraint group_team_team_same_tournament_fk
    foreign key (team_id, tournament_id) references public.teams(id, tournament_id) on delete restrict
);

