begin;
set local search_path = public, extensions;
create extension if not exists pgtap with schema extensions;
select plan(28);

create function public.test_tournament_mutation(target_id uuid, should_delete boolean)
returns integer
language plpgsql
set search_path = ''
as $$
declare
  affected_rows integer;
begin
  if should_delete then
    delete from public.tournaments where id = target_id;
  else
    update public.tournaments set name = 'Unauthorized edit' where id = target_id;
  end if;
  get diagnostics affected_rows = row_count;
  return affected_rows;
end;
$$;
grant execute on function public.test_tournament_mutation(uuid, boolean) to authenticated;

select has_table('public', 'profiles', 'profiles table exists');
select has_table('public', 'organizers', 'organizers table exists');
select has_table('public', 'organizer_members', 'organizer_members table exists');
select has_table('public', 'tournaments', 'tournaments table exists');
select has_table('public', 'team_roster_memberships', 'roster history table exists');
select has_table('public', 'matches', 'matches table exists');
select has_view('public', 'public_tournaments', 'public tournament view exists');
select ok(
  (select count(*) = 18 from pg_class c
   join pg_namespace n on n.oid = c.relnamespace
   where n.nspname = 'public' and c.relkind = 'r' and c.relrowsecurity),
  'RLS is enabled on every API table'
);

insert into auth.users (
  id, aud, role, email, encrypted_password, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('20000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'tenant-a@example.invalid', '', '{}'::jsonb, '{}'::jsonb, now(), now()),
  ('20000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'tenant-b@example.invalid', '', '{}'::jsonb, '{}'::jsonb, now(), now());

insert into public.organizers (id, name, slug, created_by)
values
  ('20000000-0000-4000-8000-000000000011', 'Tenant A', 'tenant-a-test', '20000000-0000-4000-8000-000000000001'),
  ('20000000-0000-4000-8000-000000000012', 'Tenant B', 'tenant-b-test', '20000000-0000-4000-8000-000000000002');
insert into public.organizer_members (organizer_id, user_id)
values
  ('20000000-0000-4000-8000-000000000011', '20000000-0000-4000-8000-000000000001'),
  ('20000000-0000-4000-8000-000000000012', '20000000-0000-4000-8000-000000000002');
insert into public.organizer_subscriptions (organizer_id, start_at, expires_at, status)
values
  ('20000000-0000-4000-8000-000000000011', now() - interval '1 day', now() + interval '1 day', 'active'),
  ('20000000-0000-4000-8000-000000000012', now() - interval '1 day', now() + interval '1 day', 'active');
insert into public.tournaments (id, organizer_id, name, slug, public_status)
values
  ('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000011', 'Published A', 'published-a-test', 'published'),
  ('20000000-0000-4000-8000-000000000022', '20000000-0000-4000-8000-000000000012', 'Private B', 'private-b-test', 'private');
update public.tournaments set max_players_per_team = 1, allow_roster_additions = true
where id = '20000000-0000-4000-8000-000000000021';
insert into public.teams (id, tournament_id, name)
values
  ('20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000021', 'Team A Home'),
  ('20000000-0000-4000-8000-000000000032', '20000000-0000-4000-8000-000000000021', 'Team A Away'),
  ('20000000-0000-4000-8000-000000000033', '20000000-0000-4000-8000-000000000021', 'Team A Third');
insert into public.players (id, tournament_id, full_name)
values
  ('20000000-0000-4000-8000-000000000041', '20000000-0000-4000-8000-000000000021', 'Demo Player One'),
  ('20000000-0000-4000-8000-000000000042', '20000000-0000-4000-8000-000000000021', 'Demo Player Two'),
  ('20000000-0000-4000-8000-000000000043', '20000000-0000-4000-8000-000000000021', 'Demo Player Three');
insert into public.tournament_rounds (id, tournament_id, name, round_order)
values
  ('20000000-0000-4000-8000-000000000051', '20000000-0000-4000-8000-000000000021', 'Round One', 1),
  ('20000000-0000-4000-8000-000000000052', '20000000-0000-4000-8000-000000000021', 'Round Two', 2);
insert into public.matches (id, tournament_id, round_id, home_team_id, away_team_id, match_number)
values ('20000000-0000-4000-8000-000000000061', '20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000051', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000032', 1);
insert into public.match_squads (id, match_id, team_id)
values ('20000000-0000-4000-8000-000000000071', '20000000-0000-4000-8000-000000000061', '20000000-0000-4000-8000-000000000031');
insert into public.roster_registration_windows (id, tournament_id, name, starts_at, ends_at, status)
values ('20000000-0000-4000-8000-000000000081', '20000000-0000-4000-8000-000000000021', 'Test Window', now() - interval '1 hour', now() + interval '1 hour', 'open');
insert into public.team_roster_memberships (tournament_id, team_id, player_id, jersey_number)
values ('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000032', '20000000-0000-4000-8000-000000000042', 8);
update public.teams set status = 'eliminated' where id = '20000000-0000-4000-8000-000000000032';

set local role authenticated;
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000001', true);
select is((select count(*)::integer from public.tournaments), 1, 'organizer A reads only its own tournament');
select is(public.test_tournament_mutation('20000000-0000-4000-8000-000000000022', false), 0, 'organizer A cannot update organizer B tournament');
select is(public.test_tournament_mutation('20000000-0000-4000-8000-000000000022', true), 0, 'organizer A cannot delete organizer B tournament');
select throws_ok(
  $$insert into public.teams (tournament_id, name) values ('20000000-0000-4000-8000-000000000022', 'Cross-tenant team')$$,
  '42501', null, 'organizer A cannot insert a team into organizer B tournament'
);
select throws_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000042', 6)$$,
  'P0001', null, 'player from an eliminated team cannot transfer'
);
select lives_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000041', 7)$$,
  'valid player registration succeeds within an open window'
);
select throws_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000033', '20000000-0000-4000-8000-000000000041', 7)$$,
  '23505', null, 'player cannot have duplicate active memberships'
);
select throws_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000043', 9)$$,
  'P0001', null, 'roster limit rejects a player beyond the maximum'
);
select lives_ok(
  $$insert into public.match_squad_players (match_squad_id, player_id, player_name_snapshot, jersey_number_snapshot, player_role) values ('20000000-0000-4000-8000-000000000071', '20000000-0000-4000-8000-000000000041', 'Demo Player One', 7, 'starting')$$,
  'rostered player can be added to a draft squad'
);
select lives_ok(
  $$update public.match_squads set status = 'confirmed', confirmed_by = auth.uid(), confirmed_at = now() where id = '20000000-0000-4000-8000-000000000071'$$,
  'authorized user can confirm a draft squad'
);
select throws_ok(
  $$update public.match_squad_players set player_name_snapshot = 'Changed Snapshot' where match_squad_id = '20000000-0000-4000-8000-000000000071'$$,
  'P0001', null, 'confirmed squad snapshots cannot be edited'
);
select lives_ok(
  $$select public.release_roster_membership((select id from public.team_roster_memberships where team_id = '20000000-0000-4000-8000-000000000031' and player_id = '20000000-0000-4000-8000-000000000041'), 'Test release')$$,
  'roster release keeps a history row and records the change'
);
select is((select count(*)::integer from public.roster_registration_events where player_id = '20000000-0000-4000-8000-000000000041' and event_type = 'player_released'), 1, 'roster release event is recorded');
select is((select count(*)::integer from public.match_squad_players where match_squad_id = '20000000-0000-4000-8000-000000000071' and player_name_snapshot = 'Demo Player One'), 1, 'confirmed DSP snapshot remains after roster release');

reset role;
update public.roster_registration_windows set status = 'closed' where id = '20000000-0000-4000-8000-000000000081';
insert into public.roster_registration_windows (id, tournament_id, round_id, name, starts_at, ends_at, status)
values ('20000000-0000-4000-8000-000000000082', '20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000052', 'Round Two Window', now() - interval '1 hour', now() + interval '1 hour', 'open');
set local role authenticated;
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000001', true);
select lives_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000043', 9, '20000000-0000-4000-8000-000000000052')$$,
  'round-specific registration window allows the next-round roster addition'
);
select throws_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000041', 7, '20000000-0000-4000-8000-000000000051')$$,
  'P0001', null, 'a window for another round cannot authorize registration'
);

reset role;
update public.tournaments set max_players_per_team = 2 where id = '20000000-0000-4000-8000-000000000021';
update public.roster_registration_windows set status = 'closed' where tournament_id = '20000000-0000-4000-8000-000000000021';
set local role authenticated;
select set_config('request.jwt.claim.sub', '20000000-0000-4000-8000-000000000001', true);
select throws_ok(
  $$select public.create_roster_membership('20000000-0000-4000-8000-000000000021', '20000000-0000-4000-8000-000000000031', '20000000-0000-4000-8000-000000000041', 7)$$,
  'P0001', null, 'closed registration window rejects roster additions'
);

set local role anon;
select set_config('request.jwt.claim.sub', '', true);
select is((select count(*)::integer from public.public_tournaments where id = '20000000-0000-4000-8000-000000000021'), 1, 'public visitor can read a published tournament');
select is((select count(*)::integer from public.public_tournaments where id = '20000000-0000-4000-8000-000000000022'), 0, 'public visitor cannot read a private tournament');
select throws_ok(
  $$select count(*) from public.tournaments$$,
  '42501', null, 'public visitor cannot query the private base table'
);

reset role;
select * from finish();
rollback;
