-- Development-only demo records. No real users, contact details, or credentials.
insert into public.organizers (id, name, slug, status)
values ('10000000-0000-4000-8000-000000000001', 'Organizer Demo', 'organizer-demo', 'active')
on conflict (id) do nothing;

insert into public.organizer_subscriptions (
  id, organizer_id, start_at, expires_at, status
)
values (
  '10000000-0000-4000-8000-000000000002',
  '10000000-0000-4000-8000-000000000001',
  now() - interval '1 day', now() + interval '30 days', 'active'
)
on conflict (id) do nothing;

insert into public.tournaments (
  id, organizer_id, name, slug, description, location, start_date, end_date,
  competition_format, status, public_status, min_players_per_team, max_players_per_team
)
values (
  '10000000-0000-4000-8000-000000000003',
  '10000000-0000-4000-8000-000000000001',
  'Turnamen Demo TarkamPro', 'turnamen-demo-tarkampro',
  'Data contoh lokal untuk pengembangan.', 'Lapangan Demo', current_date, current_date + 7,
  'group_stage', 'registration', 'published', 1, 23
)
on conflict (id) do nothing;

insert into public.competition_groups (id, tournament_id, name, group_order)
values ('10000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000003', 'Grup A', 1)
on conflict (id) do nothing;

insert into public.teams (id, tournament_id, name, short_name, status, group_id)
values
  ('10000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000003', 'Tim Demo Merah', 'TDM', 'registered', '10000000-0000-4000-8000-000000000004'),
  ('10000000-0000-4000-8000-000000000006', '10000000-0000-4000-8000-000000000003', 'Tim Demo Biru', 'TDB', 'registered', '10000000-0000-4000-8000-000000000004')
on conflict (id) do nothing;

insert into public.competition_group_teams (tournament_id, group_id, team_id)
values
  ('10000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000005'),
  ('10000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000006')
on conflict (group_id, team_id) do nothing;

