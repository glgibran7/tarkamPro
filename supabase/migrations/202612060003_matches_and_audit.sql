-- TarkamPro Phase 3: matches, DSP, and audit tables.
-- Remote public schema and migration history were confirmed empty on 2026-12-06.

create table public.matches (
  id uuid primary key default gen_random_uuid(),
  tournament_id uuid not null references public.tournaments(id) on delete restrict,
  round_id uuid not null,
  group_id uuid,
  home_team_id uuid not null,
  away_team_id uuid not null,
  match_number integer not null check (match_number > 0),
  leg_number integer not null default 1 check (leg_number > 0),
  scheduled_at timestamptz,
  venue text,
  home_score integer check (home_score is null or home_score >= 0),
  away_score integer check (away_score is null or away_score >= 0),
  status text not null default 'scheduled' check (status in ('scheduled', 'ongoing', 'completed', 'postponed', 'cancelled')),
  result_status text not null default 'pending' check (result_status in ('pending', 'confirmed', 'disputed')),
  started_at timestamptz,
  finished_at timestamptz,
  confirmed_at timestamptz,
  confirmed_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (tournament_id, id),
  unique (tournament_id, match_number, leg_number),
  check (home_team_id <> away_team_id),
  check (finished_at is null or started_at is null or finished_at >= started_at),
  constraint match_round_same_tournament_fk
    foreign key (round_id, tournament_id) references public.tournament_rounds(id, tournament_id) on delete restrict,
  constraint match_home_team_same_tournament_fk
    foreign key (home_team_id, tournament_id) references public.teams(id, tournament_id) on delete restrict,
  constraint match_away_team_same_tournament_fk
    foreign key (away_team_id, tournament_id) references public.teams(id, tournament_id) on delete restrict,
  constraint match_group_same_tournament_fk
    foreign key (group_id, tournament_id) references public.competition_groups(id, tournament_id) on delete restrict
);

create table public.match_events (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches(id) on delete restrict,
  team_id uuid not null references public.teams(id) on delete restrict,
  player_id uuid references public.players(id) on delete set null,
  event_type text not null check (event_type in ('goal', 'own_goal', 'yellow_card', 'red_card', 'substitution', 'penalty_scored', 'penalty_missed', 'other')),
  minute integer check (minute is null or minute >= 0),
  added_time integer check (added_time is null or added_time >= 0),
  description text,
  metadata jsonb not null default '{}'::jsonb check (jsonb_typeof(metadata) = 'object'),
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.match_squads (
  id uuid primary key default gen_random_uuid(),
  match_id uuid not null references public.matches(id) on delete restrict,
  team_id uuid not null references public.teams(id) on delete restrict,
  status text not null default 'draft' check (status in ('draft', 'submitted', 'confirmed', 'rejected')),
  submitted_by uuid references public.profiles(id) on delete set null,
  submitted_at timestamptz,
  confirmed_by uuid references public.profiles(id) on delete set null,
  confirmed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (match_id, team_id),
  unique (id, team_id)
);

create table public.match_squad_players (
  id uuid primary key default gen_random_uuid(),
  match_squad_id uuid not null references public.match_squads(id) on delete restrict,
  player_id uuid references public.players(id) on delete set null,
  player_name_snapshot text not null check (length(trim(player_name_snapshot)) > 0),
  jersey_number_snapshot integer check (jersey_number_snapshot is null or jersey_number_snapshot between 0 and 99),
  position_snapshot text,
  player_photo_snapshot text,
  player_role text not null check (player_role in ('starting', 'substitute')),
  created_at timestamptz not null default now(),
  unique (match_squad_id, player_id)
);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organizer_id uuid references public.organizers(id) on delete restrict,
  tournament_id uuid references public.tournaments(id) on delete restrict,
  actor_id uuid references public.profiles(id) on delete set null,
  entity_type text not null,
  entity_id uuid not null,
  action text not null,
  old_data jsonb,
  new_data jsonb,
  reason text,
  created_at timestamptz not null default now(),
  check (old_data is null or jsonb_typeof(old_data) = 'object'),
  check (new_data is null or jsonb_typeof(new_data) = 'object')
);

