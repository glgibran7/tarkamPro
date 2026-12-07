-- TarkamPro Phase 3: database indexes.
-- Remote public schema and migration history were confirmed empty on 2026-12-06.

create index organizer_members_user_active_idx on public.organizer_members(user_id, organizer_id) where is_active;
create index subscriptions_current_idx on public.organizer_subscriptions(organizer_id, status, expires_at desc);
create index tournaments_organizer_status_idx on public.tournaments(organizer_id, status, public_status);
create index teams_tournament_status_idx on public.teams(tournament_id, status);
create index players_tournament_name_idx on public.players(tournament_id, full_name);
create index roster_team_status_idx on public.team_roster_memberships(team_id, status) where left_at is null;
create index rounds_tournament_order_idx on public.tournament_rounds(tournament_id, round_order);
create index matches_tournament_schedule_idx on public.matches(tournament_id, scheduled_at);
create index matches_tournament_result_idx on public.matches(tournament_id, result_status);
create index match_events_match_created_idx on public.match_events(match_id, created_at);
create index match_squads_match_status_idx on public.match_squads(match_id, status);
create index audit_logs_organizer_created_idx on public.audit_logs(organizer_id, created_at desc);
create index audit_logs_tournament_created_idx on public.audit_logs(tournament_id, created_at desc);

