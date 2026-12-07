-- Private tenant access is granted through RLS. Public visitors only receive
-- column-limited views for published tournaments.

create or replace function public.can_access_match(target_match_id uuid, require_active_subscription boolean default false)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.matches m
    where m.id = target_match_id
      and public.can_access_tournament(m.tournament_id, require_active_subscription)
  );
$$;

create or replace function public.can_manage_organizer(target_organizer_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_super_admin() or (
    public.is_organizer_member(target_organizer_id)
    and public.organizer_subscription_is_current(target_organizer_id)
  );
$$;

create or replace function public.get_subscription_admin_details(target_organizer_id uuid)
returns table (subscription_id uuid, amount numeric, notes text, created_by uuid)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if not public.is_super_admin() then
    raise exception 'Only a super admin can read subscription administration details';
  end if;
  return query
    select s.id, s.amount, s.notes, s.created_by
    from public.organizer_subscriptions s
    where s.organizer_id = target_organizer_id
    order by s.created_at desc;
end;
$$;

create or replace function public.can_access_squad(target_squad_id uuid, require_active_subscription boolean default false)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.match_squads s
    where s.id = target_squad_id
      and public.can_access_match(s.match_id, require_active_subscription)
  );
$$;

create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if new.system_role is distinct from old.system_role and not public.is_super_admin() then
    raise exception 'Only a super admin can change system roles';
  end if;
  return new;
end;
$$;

create trigger profiles_protect_system_role
  before update on public.profiles
  for each row execute function public.protect_profile_role();

do $$
declare
  target_table text;
begin
  foreach target_table in array array[
    'profiles', 'organizers', 'organizer_members', 'organizer_subscriptions', 'tournaments',
    'teams', 'players', 'team_roster_memberships', 'tournament_rounds',
    'roster_registration_windows', 'roster_registration_events', 'competition_groups',
    'competition_group_teams', 'matches', 'match_events', 'match_squads',
    'match_squad_players', 'audit_logs'
  ] loop
    execute format('alter table public.%I enable row level security', target_table);
    execute format('revoke all on public.%I from anon', target_table);
    execute format('grant select, insert, update, delete on public.%I to authenticated', target_table);
  end loop;
end;
$$;

grant execute on function public.is_super_admin() to authenticated;
grant execute on function public.is_organizer_member(uuid) to authenticated;
grant execute on function public.can_access_tournament(uuid, boolean) to authenticated;
grant execute on function public.can_access_match(uuid, boolean) to authenticated;
grant execute on function public.can_access_squad(uuid, boolean) to authenticated;
grant execute on function public.can_manage_organizer(uuid) to authenticated;
grant execute on function public.create_roster_membership(uuid, uuid, uuid, integer, uuid) to authenticated;
grant execute on function public.release_roster_membership(uuid, text) to authenticated;
grant execute on function public.get_subscription_admin_details(uuid) to authenticated;
revoke all on function public.is_super_admin() from public, anon;
revoke all on function public.is_organizer_member(uuid) from public, anon;
revoke all on function public.organizer_subscription_is_current(uuid) from public, anon, authenticated;
revoke all on function public.can_access_tournament(uuid, boolean) from public, anon;
revoke all on function public.can_access_match(uuid, boolean) from public, anon;
revoke all on function public.can_access_squad(uuid, boolean) from public, anon;
revoke all on function public.can_manage_organizer(uuid) from public, anon;
revoke all on function public.create_roster_membership(uuid, uuid, uuid, integer, uuid) from public, anon;
revoke all on function public.release_roster_membership(uuid, text) from public, anon;
revoke all on function public.get_subscription_admin_details(uuid) from public, anon;
revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;
revoke all on function public.set_updated_at() from public, anon, authenticated;
revoke all on function public.validate_match_event_context() from public, anon, authenticated;
revoke all on function public.validate_match_squad_context() from public, anon, authenticated;
revoke all on function public.validate_squad_player_context() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_mutation() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_update() from public, anon, authenticated;
revoke all on function public.prevent_confirmed_squad_delete() from public, anon, authenticated;
revoke all on function public.protect_profile_role() from public, anon, authenticated;
revoke all on function public.enforce_roster_limit() from public, anon, authenticated;
revoke all on function public.validate_roster_registration_window() from public, anon, authenticated;
revoke all on function public.guard_confirmed_match_result() from public, anon, authenticated;

create policy profiles_select_self_or_admin on public.profiles
  for select to authenticated using (id = (select auth.uid()) or public.is_super_admin());
create policy profiles_update_self_or_admin on public.profiles
  for update to authenticated using (id = (select auth.uid()) or public.is_super_admin())
  with check (id = (select auth.uid()) or public.is_super_admin());

create policy organizers_select_member_or_admin on public.organizers
  for select to authenticated using (public.is_organizer_member(id) or public.is_super_admin());
create policy organizers_insert_admin on public.organizers
  for insert to authenticated with check (public.is_super_admin());
create policy organizers_update_admin on public.organizers
  for update to authenticated using (public.is_super_admin()) with check (public.is_super_admin());

create policy organizer_members_select_self_or_admin on public.organizer_members
  for select to authenticated using (user_id = (select auth.uid()) or public.is_super_admin());
create policy organizer_members_manage_admin on public.organizer_members
  for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());

create policy organizer_subscriptions_select_member_or_admin on public.organizer_subscriptions
  for select to authenticated using (public.is_organizer_member(organizer_id) or public.is_super_admin());
create policy organizer_subscriptions_manage_admin on public.organizer_subscriptions
  for all to authenticated using (public.is_super_admin()) with check (public.is_super_admin());
revoke select on public.organizer_subscriptions from authenticated;
grant select (id, organizer_id, start_at, expires_at, status, amount, created_at)
  on public.organizer_subscriptions to authenticated;

create policy tournaments_select_member_or_admin on public.tournaments
  for select to authenticated using (public.can_access_tournament(id, false));
create policy tournaments_insert_active_member on public.tournaments
  for insert to authenticated with check (
    public.can_manage_organizer(organizer_id)
  );
create policy tournaments_update_active_member on public.tournaments
  for update to authenticated using (
    public.is_super_admin() or (
      public.can_manage_organizer(organizer_id)
    )
  ) with check (
    public.is_super_admin() or (
      public.can_manage_organizer(organizer_id)
    )
  );

do $$
declare
  target_table text;
  target_policy text;
begin
  foreach target_table in array array[
    'teams', 'players', 'tournament_rounds',
    'roster_registration_windows', 'competition_groups',
    'competition_group_teams', 'matches'
  ] loop
    target_policy := target_table || '_select_tenant';
    execute format('create policy %I on public.%I for select to authenticated using (public.can_access_tournament(tournament_id, false))', target_policy, target_table);
    target_policy := target_table || '_insert_tenant';
    execute format('create policy %I on public.%I for insert to authenticated with check (public.can_access_tournament(tournament_id, true))', target_policy, target_table);
    target_policy := target_table || '_update_tenant';
    execute format('create policy %I on public.%I for update to authenticated using (public.can_access_tournament(tournament_id, true)) with check (public.can_access_tournament(tournament_id, true))', target_policy, target_table);
    target_policy := target_table || '_delete_tenant';
    execute format('create policy %I on public.%I for delete to authenticated using (public.can_access_tournament(tournament_id, true))', target_policy, target_table);
  end loop;
end;
$$;

create policy team_roster_memberships_select_tenant on public.team_roster_memberships
  for select to authenticated using (public.can_access_tournament(tournament_id, false));
create policy roster_registration_events_select_tenant on public.roster_registration_events
  for select to authenticated using (public.can_access_tournament(tournament_id, false));

create policy match_events_select_tenant on public.match_events
  for select to authenticated using (public.can_access_match(match_id, false));
create policy match_events_insert_tenant on public.match_events
  for insert to authenticated with check (public.can_access_match(match_id, true));
create policy match_events_update_tenant on public.match_events
  for update to authenticated using (public.can_access_match(match_id, true)) with check (public.can_access_match(match_id, true));
create policy match_events_delete_tenant on public.match_events
  for delete to authenticated using (public.can_access_match(match_id, true));

create policy match_squads_select_tenant on public.match_squads
  for select to authenticated using (public.can_access_match(match_id, false));
create policy match_squads_insert_tenant on public.match_squads
  for insert to authenticated with check (public.can_access_match(match_id, true));
create policy match_squads_update_tenant on public.match_squads
  for update to authenticated using (public.can_access_match(match_id, true)) with check (public.can_access_match(match_id, true));
create policy match_squads_delete_tenant on public.match_squads
  for delete to authenticated using (public.can_access_match(match_id, true));

create policy match_squad_players_select_tenant on public.match_squad_players
  for select to authenticated using (public.can_access_squad(match_squad_id, false));
create policy match_squad_players_insert_tenant on public.match_squad_players
  for insert to authenticated with check (public.can_access_squad(match_squad_id, true));
create policy match_squad_players_update_tenant on public.match_squad_players
  for update to authenticated using (public.can_access_squad(match_squad_id, true)) with check (public.can_access_squad(match_squad_id, true));
create policy match_squad_players_delete_tenant on public.match_squad_players
  for delete to authenticated using (public.can_access_squad(match_squad_id, true));

create policy audit_logs_select_member_or_admin on public.audit_logs
  for select to authenticated using (
    public.is_super_admin()
    or (organizer_id is not null and public.is_organizer_member(organizer_id))
    or (tournament_id is not null and public.can_access_tournament(tournament_id, false))
  );

create view public.public_tournaments with (security_barrier = true) as
  select id, name, slug, description, logo_url, banner_url, location, start_date, end_date,
         timezone, competition_format, status, public_status
  from public.tournaments where public_status = 'published';

create view public.public_teams with (security_barrier = true) as
  select tm.id, tm.tournament_id, tm.name, tm.short_name, tm.logo_url, tm.status, tm.group_id
  from public.teams tm
  join public.tournaments t on t.id = tm.tournament_id
  where t.public_status = 'published';

create view public.public_players with (security_barrier = true) as
  select p.id, p.tournament_id, p.full_name, p.photo_url, p.position
  from public.players p
  join public.tournaments t on t.id = p.tournament_id
  where t.public_status = 'published';

create view public.public_roster with (security_barrier = true) as
  select r.tournament_id, r.team_id, r.player_id, p.full_name, r.jersey_number, p.position, p.photo_url
  from public.team_roster_memberships r
  join public.players p on p.id = r.player_id and p.tournament_id = r.tournament_id
  join public.tournaments t on t.id = r.tournament_id
  where t.public_status = 'published' and r.left_at is null and r.status = 'active';

create view public.public_rounds with (security_barrier = true) as
  select r.id, r.tournament_id, r.name, r.round_order, r.round_type, r.status
  from public.tournament_rounds r
  join public.tournaments t on t.id = r.tournament_id
  where t.public_status = 'published';

create view public.public_groups with (security_barrier = true) as
  select g.id, g.tournament_id, g.name, g.group_order
  from public.competition_groups g
  join public.tournaments t on t.id = g.tournament_id
  where t.public_status = 'published';

create view public.public_matches with (security_barrier = true) as
  select m.id, m.tournament_id, m.round_id, m.group_id, m.home_team_id, m.away_team_id,
         m.match_number, m.leg_number, m.scheduled_at, m.venue, m.home_score, m.away_score,
         m.status, m.result_status, m.started_at, m.finished_at
  from public.matches m
  join public.tournaments t on t.id = m.tournament_id
  where t.public_status = 'published';

create view public.public_match_events with (security_barrier = true) as
  select e.id, e.match_id, e.team_id, e.player_id, e.event_type, e.minute, e.added_time, e.description
  from public.match_events e
  join public.matches m on m.id = e.match_id
  join public.tournaments t on t.id = m.tournament_id
  where t.public_status = 'published';

create view public.public_confirmed_squads with (security_barrier = true) as
  select s.match_id, s.team_id, sp.player_name_snapshot, sp.jersey_number_snapshot,
         sp.position_snapshot, sp.player_photo_snapshot, sp.player_role
  from public.match_squads s
  join public.match_squad_players sp on sp.match_squad_id = s.id
  join public.matches m on m.id = s.match_id
  join public.tournaments t on t.id = m.tournament_id
  where t.public_status = 'published' and s.status = 'confirmed';

revoke all on public.profiles, public.organizers, public.organizer_members,
  public.organizer_subscriptions, public.tournaments, public.teams, public.players,
  public.team_roster_memberships, public.tournament_rounds, public.roster_registration_windows,
  public.roster_registration_events, public.competition_groups, public.competition_group_teams,
  public.matches, public.match_events, public.match_squads, public.match_squad_players,
  public.audit_logs from anon;

grant select on public.public_tournaments, public.public_teams, public.public_players,
  public.public_roster, public.public_rounds, public.public_groups, public.public_matches,
  public.public_match_events, public.public_confirmed_squads to anon, authenticated;

