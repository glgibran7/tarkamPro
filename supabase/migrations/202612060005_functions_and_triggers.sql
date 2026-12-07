-- TarkamPro Phase 3: database functions and triggers.
-- Remote public schema and migration history were confirmed empty on 2026-12-06.

create or replace function public.is_super_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = (select auth.uid()) and p.system_role = 'super_admin'
  );
$$;

create or replace function public.is_organizer_member(target_organizer_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.organizer_members om
    join public.organizers o on o.id = om.organizer_id
    where om.organizer_id = target_organizer_id
      and om.user_id = (select auth.uid())
      and om.is_active
      and o.status = 'active'
  );
$$;

create or replace function public.organizer_subscription_is_current(target_organizer_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.organizer_subscriptions s
    where s.organizer_id = target_organizer_id
      and s.status = 'active'
      and now() >= s.start_at
      and now() < s.expires_at
  );
$$;

create or replace function public.can_access_tournament(target_tournament_id uuid, require_active_subscription boolean default false)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_super_admin() or exists (
    select 1 from public.tournaments t
    where t.id = target_tournament_id
      and public.is_organizer_member(t.organizer_id)
      and (not require_active_subscription or public.organizer_subscription_is_current(t.organizer_id))
  );
$$;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    nullif(new.raw_user_meta_data ->> 'full_name', ''),
    nullif(new.raw_user_meta_data ->> 'avatar_url', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create or replace function public.validate_match_event_context()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  match_tournament_id uuid;
begin
  select tournament_id into match_tournament_id from public.matches where id = new.match_id;
  if match_tournament_id is null then
    raise exception 'Match does not exist';
  end if;
  if not exists (
    select 1 from public.teams t
    where t.id = new.team_id and t.tournament_id = match_tournament_id
      and t.id in (
        select m.home_team_id from public.matches m where m.id = new.match_id
        union all
        select m.away_team_id from public.matches m where m.id = new.match_id
      )
  ) then
    raise exception 'Match event team must be a participating team in the same tournament';
  end if;
  if new.player_id is not null and not exists (
    select 1 from public.players p
    join public.team_roster_memberships r on r.player_id = p.id and r.tournament_id = p.tournament_id
    where p.id = new.player_id and p.tournament_id = match_tournament_id and r.team_id = new.team_id
  ) then
    raise exception 'Match event player must belong to the event team in the same tournament';
  end if;
  return new;
end;
$$;

create or replace function public.validate_match_squad_context()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  match_tournament_id uuid;
begin
  select tournament_id into match_tournament_id from public.matches where id = new.match_id;
  if match_tournament_id is null or not exists (
    select 1 from public.teams t
    where t.id = new.team_id and t.tournament_id = match_tournament_id
      and t.id in (
        select m.home_team_id from public.matches m where m.id = new.match_id
        union all
        select m.away_team_id from public.matches m where m.id = new.match_id
      )
  ) then
    raise exception 'Squad team must be a participating team in the same tournament';
  end if;
  return new;
end;
$$;

create or replace function public.validate_squad_player_context()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  squad_team_id uuid;
  squad_status text;
begin
  select team_id, status into squad_team_id, squad_status
  from public.match_squads where id = new.match_squad_id;
  if squad_status is null then
    raise exception 'Match squad does not exist';
  end if;
  if squad_status = 'confirmed' then
    raise exception 'Confirmed squads are immutable';
  end if;
  if new.player_id is not null and not exists (
    select 1 from public.team_roster_memberships r
    join public.match_squads s on s.id = new.match_squad_id
    join public.matches m on m.id = s.match_id
    where r.player_id = new.player_id
      and r.team_id = squad_team_id
      and r.tournament_id = m.tournament_id
  ) then
    raise exception 'Squad player must have roster history with this team in the same tournament';
  end if;
  return new;
end;
$$;

create or replace function public.prevent_confirmed_squad_mutation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_squad_id uuid;
begin
  target_squad_id := case when tg_op = 'DELETE' then old.match_squad_id else new.match_squad_id end;
  if exists (select 1 from public.match_squads where id = target_squad_id and status = 'confirmed') then
    raise exception 'Confirmed squads are immutable';
  end if;
  if tg_op = 'DELETE' then
    return old;
  end if;
  return new;
end;
$$;

create or replace function public.prevent_confirmed_squad_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.status = 'confirmed' then
    raise exception 'Confirmed squads are immutable';
  end if;
  return new;
end;
$$;

create or replace function public.prevent_confirmed_squad_delete()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if old.status = 'confirmed' then
    raise exception 'Confirmed squads are immutable';
  end if;
  return old;
end;
$$;

create or replace function public.enforce_roster_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  tournament_max integer;
  current_count integer;
  target_team_status text;
begin
  if new.left_at is not null or new.status <> 'active' then
    return new;
  end if;
  select t.max_players_per_team, tm.status
    into tournament_max, target_team_status
  from public.tournaments t
  join public.teams tm on tm.tournament_id = t.id
  where t.id = new.tournament_id and tm.id = new.team_id
  for update of tm;
  if tournament_max is null then
    raise exception 'Roster tournament or team is invalid';
  end if;
  if target_team_status in ('eliminated', 'withdrawn') then
    raise exception 'Roster cannot be changed for an eliminated or withdrawn team';
  end if;
  if exists (
    select 1 from public.teams old_team
    join public.team_roster_memberships old_roster on old_roster.team_id = old_team.id
    where old_roster.tournament_id = new.tournament_id
      and old_roster.player_id = new.player_id and old_roster.left_at is null
      and old_team.status = 'eliminated'
  ) then
    raise exception 'A player from an eliminated team cannot be transferred';
  end if;
  select count(*) into current_count from public.team_roster_memberships r
    where r.team_id = new.team_id and r.left_at is null
      and r.status in ('active', 'suspended')
      and (tg_op = 'INSERT' or r.id <> new.id);
  if current_count >= tournament_max then
    raise exception 'Maximum roster size reached';
  end if;
  return new;
end;
$$;

create or replace function public.validate_roster_registration_window()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  allow_additions boolean;
begin
  if new.left_at is not null or new.status <> 'active' then
    return new;
  end if;
  select allow_roster_additions into allow_additions
    from public.tournaments where id = new.tournament_id;
  if allow_additions is distinct from true then
    raise exception 'Tournament does not allow roster additions';
  end if;
  if not exists (
    select 1 from public.roster_registration_windows w
    where w.tournament_id = new.tournament_id and w.status = 'open'
      and now() >= w.starts_at and now() < w.ends_at
  ) then
    raise exception 'No roster registration window is currently open';
  end if;
  return new;
end;
$$;

create or replace function public.guard_confirmed_match_result()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if old.result_status = 'confirmed'
     and (new.home_score, new.away_score, new.result_status)
         is distinct from (old.home_score, old.away_score, old.result_status)
     and not public.is_super_admin() then
    raise exception 'Confirmed match results require a super admin correction';
  end if;
  return new;
end;
$$;

create or replace function public.create_roster_membership(
  target_tournament_id uuid,
  target_team_id uuid,
  target_player_id uuid,
  target_jersey_number integer default null,
  target_round_id uuid default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  created_membership_id uuid;
begin
  if auth.uid() is null or not public.can_access_tournament(target_tournament_id, true) then
    raise exception 'Not authorized to manage this tournament';
  end if;
  if not exists (
    select 1 from public.teams tm
    where tm.id = target_team_id and tm.tournament_id = target_tournament_id
      and tm.status in ('registered', 'approved', 'active')
  ) then
    raise exception 'Target team is not eligible for roster registration';
  end if;
  if not exists (
    select 1 from public.roster_registration_windows w
    where w.tournament_id = target_tournament_id
      and w.status = 'open'
      and now() >= w.starts_at and now() < w.ends_at
      and (w.round_id is null or w.round_id = target_round_id)
  ) then
    raise exception 'No roster registration window is open for the requested round';
  end if;
  insert into public.team_roster_memberships (
    tournament_id, team_id, player_id, jersey_number, status
  ) values (
    target_tournament_id, target_team_id, target_player_id, target_jersey_number, 'active'
  ) returning id into created_membership_id;
  insert into public.roster_registration_events (
    tournament_id, team_id, player_id, membership_id, event_type, performed_by
  ) values (
    target_tournament_id, target_team_id, target_player_id, created_membership_id, 'player_added', auth.uid()
  );
  return created_membership_id;
end;
$$;

create or replace function public.release_roster_membership(
  target_membership_id uuid,
  release_reason text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  target_membership public.team_roster_memberships%rowtype;
begin
  select * into target_membership
  from public.team_roster_memberships
  where id = target_membership_id
  for update;
  if not found then
    raise exception 'Roster membership does not exist';
  end if;
  if auth.uid() is null or not public.can_access_tournament(target_membership.tournament_id, true) then
    raise exception 'Not authorized to manage this tournament';
  end if;
  if target_membership.left_at is not null then
    raise exception 'Roster membership is already closed';
  end if;
  update public.team_roster_memberships
  set left_at = now(), status = 'released', exit_reason = release_reason
  where id = target_membership.id;
  insert into public.roster_registration_events (
    tournament_id, team_id, player_id, membership_id, event_type, description, performed_by
  ) values (
    target_membership.tournament_id, target_membership.team_id, target_membership.player_id,
    target_membership.id, 'player_released', release_reason, auth.uid()
  );
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();

do $$
declare
  target_table text;
begin
  foreach target_table in array array[
    'profiles', 'organizers', 'tournaments', 'teams', 'players', 'tournament_rounds', 'matches', 'match_squads'
  ] loop
    execute format('create trigger %I_set_updated_at before update on public.%I for each row execute function public.set_updated_at()', target_table, target_table);
  end loop;
end;
$$;

create trigger match_events_validate_context
  before insert or update on public.match_events
  for each row execute function public.validate_match_event_context();
create trigger match_squads_validate_context
  before insert or update on public.match_squads
  for each row execute function public.validate_match_squad_context();
create trigger match_squad_players_validate_context
  before insert or update on public.match_squad_players
  for each row execute function public.validate_squad_player_context();
create trigger match_squad_players_immutable_guard
  before update or delete on public.match_squad_players
  for each row execute function public.prevent_confirmed_squad_mutation();
create trigger match_squads_immutable_guard
  before update on public.match_squads
  for each row execute function public.prevent_confirmed_squad_update();
create trigger match_squads_immutable_delete_guard
  before delete on public.match_squads
  for each row execute function public.prevent_confirmed_squad_delete();
create trigger team_roster_limit_guard
  before insert or update on public.team_roster_memberships
  for each row execute function public.enforce_roster_limit();
create trigger team_roster_window_guard
  before insert or update on public.team_roster_memberships
  for each row execute function public.validate_roster_registration_window();
create trigger matches_confirmed_result_guard
  before update on public.matches
  for each row execute function public.guard_confirmed_match_result();

-- Do not leave default PUBLIC execute grants on helpers or trigger functions.
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.is_super_admin() from public, anon, authenticated;
revoke all on function public.is_organizer_member(uuid) from public, anon, authenticated;
revoke all on function public.organizer_subscription_is_current(uuid) from public, anon, authenticated;
revoke all on function public.can_access_tournament(uuid, boolean) from public, anon, authenticated;
revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;
revoke all on function public.validate_match_event_context() from public, anon, authenticated;
revoke all on function public.validate_match_squad_context() from public, anon, authenticated;
revoke all on function public.validate_squad_player_context() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_mutation() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_update() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_delete() from public, anon, authenticated;
revoke all on function public.enforce_roster_limit() from public, anon, authenticated;
revoke all on function public.validate_roster_registration_window() from public, anon, authenticated;
revoke all on function public.guard_confirmed_match_result() from public, anon, authenticated;
revoke all on function public.create_roster_membership(uuid, uuid, uuid, integer, uuid) from public, anon, authenticated;
revoke all on function public.release_roster_membership(uuid, text) from public, anon, authenticated;

