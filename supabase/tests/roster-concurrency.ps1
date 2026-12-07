$ErrorActionPreference = 'Stop'
$containerName = 'supabase_db_tarkampro'
$tournamentId = '30000000-0000-4000-8000-000000000001'
$organizerId = '30000000-0000-4000-8000-000000000002'
$teamId = '30000000-0000-4000-8000-000000000003'
$firstPlayerId = '30000000-0000-4000-8000-000000000004'
$secondPlayerId = '30000000-0000-4000-8000-000000000005'
$windowId = '30000000-0000-4000-8000-000000000006'

$cleanupSql = @"
delete from public.roster_registration_events where tournament_id = '$tournamentId';
delete from public.team_roster_memberships where tournament_id = '$tournamentId';
delete from public.roster_registration_windows where tournament_id = '$tournamentId';
delete from public.players where tournament_id = '$tournamentId';
delete from public.teams where tournament_id = '$tournamentId';
delete from public.tournaments where id = '$tournamentId';
delete from public.organizer_subscriptions where organizer_id = '$organizerId';
delete from public.organizers where id = '$organizerId';
"@

$setupSql = @"
insert into public.organizers (id, name, slug) values ('$organizerId', 'Concurrency Test', 'concurrency-test');
insert into public.organizer_subscriptions (organizer_id, start_at, expires_at, status)
values ('$organizerId', now() - interval '1 day', now() + interval '1 day', 'active');
insert into public.tournaments (id, organizer_id, name, slug, allow_roster_additions, max_players_per_team)
values ('$tournamentId', '$organizerId', 'Concurrency Test', 'concurrency-test', true, 1);
insert into public.teams (id, tournament_id, name) values ('$teamId', '$tournamentId', 'Concurrency Team');
insert into public.players (id, tournament_id, full_name)
values ('$firstPlayerId', '$tournamentId', 'Concurrent Player One'), ('$secondPlayerId', '$tournamentId', 'Concurrent Player Two');
insert into public.roster_registration_windows (id, tournament_id, name, starts_at, ends_at, status)
values ('$windowId', '$tournamentId', 'Concurrency Window', now() - interval '1 day', now() + interval '1 day', 'open');
"@

$firstInsert = @"
begin;
insert into public.team_roster_memberships (tournament_id, team_id, player_id)
values ('$tournamentId', '$teamId', '$firstPlayerId');
select pg_sleep(3);
commit;
"@
$secondInsert = @"
begin;
insert into public.team_roster_memberships (tournament_id, team_id, player_id)
values ('$tournamentId', '$teamId', '$secondPlayerId');
commit;
"@

function Invoke-LocalSql([string]$sqlText) {
  $output = $sqlText | docker exec -i $containerName psql -U postgres -d postgres -v ON_ERROR_STOP=1 2>&1
  if ($LASTEXITCODE -ne 0) { throw 'Local PostgreSQL setup or cleanup failed.' }
}

try {
  $running = docker inspect --format '{{.State.Running}}' $containerName 2>$null
  if ($LASTEXITCODE -ne 0 -or $running -ne 'true') {
    throw 'Start the local Supabase stack with npm run db:start before running this test.'
  }

  Invoke-LocalSql $cleanupSql
  Invoke-LocalSql $setupSql

  $runner = {
    param($dbContainer, $sqlText)
    $output = $sqlText | docker exec -i $dbContainer psql -U postgres -d postgres -v ON_ERROR_STOP=1 2>&1
    [pscustomobject]@{ ExitCode = $LASTEXITCODE; Output = [string]::Join("`n", $output) }
  }
  $delayedRunner = {
    param($dbContainer, $sqlText)
    Start-Sleep -Milliseconds 250
    $output = $sqlText | docker exec -i $dbContainer psql -U postgres -d postgres -v ON_ERROR_STOP=1 2>&1
    [pscustomobject]@{ ExitCode = $LASTEXITCODE; Output = [string]::Join("`n", $output) }
  }

  $jobA = Start-Job -ScriptBlock $runner -ArgumentList $containerName, $firstInsert
  $jobB = Start-Job -ScriptBlock $delayedRunner -ArgumentList $containerName, $secondInsert
  Wait-Job -Job $jobA, $jobB | Out-Null
  $resultA = Receive-Job -Job $jobA
  $resultB = Receive-Job -Job $jobB
  Remove-Job -Job $jobA, $jobB

  $results = @($resultA, $resultB)
  $successes = @($results | Where-Object ExitCode -eq 0).Count
  $failures = @($results | Where-Object ExitCode -ne 0)
  if ($successes -ne 1 -or $failures.Count -ne 1 -or $failures[0].Output -notmatch 'Maximum roster size reached') {
    throw 'Expected exactly one concurrent registration to succeed and the other to be rejected by the roster limit.'
  }

  $activeCount = docker exec $containerName psql -U postgres -d postgres -Atc "select count(*) from public.team_roster_memberships where team_id = '$teamId' and left_at is null and status = 'active';"
  if ($LASTEXITCODE -ne 0 -or $activeCount.Trim() -ne '1') {
    throw 'Concurrent roster test did not leave exactly one active membership.'
  }

  Write-Output 'Concurrent roster test passed: one registration succeeded and one was rejected at the maximum.'
}
finally {
  Invoke-LocalSql $cleanupSql
}
