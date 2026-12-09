begin;
set local search_path = public, extensions;
create extension if not exists pgtap with schema extensions;
select plan(10);

insert into auth.users (
  id, aud, role, email, encrypted_password, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('40000000-0000-4000-8000-000000000001', 'authenticated', 'authenticated', 'phase4-admin@example.invalid', '', '{}'::jsonb, '{}'::jsonb, now(), now()),
  ('40000000-0000-4000-8000-000000000002', 'authenticated', 'authenticated', 'phase4-organizer-a@example.invalid', '', '{}'::jsonb, '{}'::jsonb, now(), now()),
  ('40000000-0000-4000-8000-000000000003', 'authenticated', 'authenticated', 'phase4-organizer-b@example.invalid', '', '{}'::jsonb, '{}'::jsonb, now(), now());
delete from public.profiles where id = '40000000-0000-4000-8000-000000000001';
insert into public.profiles (id, system_role) values ('40000000-0000-4000-8000-000000000001', 'super_admin');
insert into public.organizers (id, name, slug, created_by) values
  ('40000000-0000-4000-8000-000000000011', 'Phase 4 Tenant A', 'phase4-tenant-a', '40000000-0000-4000-8000-000000000001'),
  ('40000000-0000-4000-8000-000000000012', 'Phase 4 Tenant B', 'phase4-tenant-b', '40000000-0000-4000-8000-000000000001');
insert into public.organizer_members (organizer_id, user_id) values
  ('40000000-0000-4000-8000-000000000011', '40000000-0000-4000-8000-000000000002'),
  ('40000000-0000-4000-8000-000000000012', '40000000-0000-4000-8000-000000000003');
insert into public.organizer_subscriptions (organizer_id, start_at, expires_at, status) values
  ('40000000-0000-4000-8000-000000000011', now() - interval '1 day', now() + interval '1 day', 'active'),
  ('40000000-0000-4000-8000-000000000012', now() - interval '1 day', now() + interval '1 day', 'active');

set local role authenticated;
select set_config('request.jwt.claim.sub', '40000000-0000-4000-8000-000000000002', true);
select ok(not public.is_super_admin(), 'organizer account is not a super admin');
select is((select count(*)::integer from public.profiles), 1, 'profile query is restricted to current user');
select is((select count(*)::integer from public.organizer_members), 1, 'membership query is restricted to current user');
select ok(public.is_organizer_member('40000000-0000-4000-8000-000000000011'), 'membership helper confirms own tenant');
select ok(not public.is_organizer_member('40000000-0000-4000-8000-000000000012'), 'membership helper denies another tenant');
select ok(public.can_manage_organizer('40000000-0000-4000-8000-000000000011'), 'database permits own current subscription');
select ok(not public.can_manage_organizer('40000000-0000-4000-8000-000000000012'), 'database denies management of another tenant');
select throws_ok(
  $$update public.profiles set system_role = 'super_admin' where id = auth.uid()$$,
  'P0001', 'Only a super admin can change system roles', 'organizer cannot grant self Super Admin role'
);
select throws_ok(
  $$insert into public.organizers (name, slug) values ('Unauthorized', 'phase4-unauthorized')$$,
  '42501', null, 'organizer cannot provision another organizer through the public database API'
);

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub', '40000000-0000-4000-8000-000000000001', true);
select ok(public.is_super_admin(), 'database profile recognizes the Super Admin role');

reset role;
select * from finish();
rollback;
