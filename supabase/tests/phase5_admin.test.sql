begin;
set local search_path = public, extensions;
create extension if not exists pgtap with schema extensions;
select plan(10);

insert into auth.users (id,aud,role,email,encrypted_password,raw_app_meta_data,raw_user_meta_data,created_at,updated_at)
values
 ('50000000-0000-4000-8000-000000000001','authenticated','authenticated','phase5-admin@example.invalid','','{}','{}',now(),now()),
 ('50000000-0000-4000-8000-000000000002','authenticated','authenticated','phase5-organizer@example.invalid','','{}','{}',now(),now());
delete from public.profiles where id='50000000-0000-4000-8000-000000000001';
insert into public.profiles(id,system_role) values ('50000000-0000-4000-8000-000000000001','super_admin');
insert into public.organizers(id,name,slug,email) values
 ('50000000-0000-4000-8000-000000000011','Phase Five Test','phase-five-test','phase5-organizer@example.invalid');
insert into public.organizer_members(organizer_id,user_id) values
 ('50000000-0000-4000-8000-000000000011','50000000-0000-4000-8000-000000000002');

set local role authenticated;
select set_config('request.jwt.claim.sub','50000000-0000-4000-8000-000000000002',true);
select throws_ok(
  $$select public.admin_set_organizer_status('50000000-0000-4000-8000-000000000011','suspended','not allowed')$$,
  '42501','Super Admin access required.','Organizer cannot invoke administrative status mutation'
);

reset role;
set local role authenticated;
select set_config('request.jwt.claim.sub','50000000-0000-4000-8000-000000000001',true);
select lives_ok(
  $$select public.admin_update_organizer('50000000-0000-4000-8000-000000000011','Phase Five Updated','Owner','0812345678','Test address','Verified correction')$$,
  'Super Admin can update Organizer information'
);
select is((select name from public.organizers where id='50000000-0000-4000-8000-000000000011'),'Phase Five Updated','Organizer details were saved');
select is((select count(*)::integer from public.audit_logs where organizer_id='50000000-0000-4000-8000-000000000011' and action='organizer.updated'),1,'Organizer update wrote an audit row');
select lives_ok(
  $$select public.admin_create_subscription('50000000-0000-4000-8000-000000000011',now()+interval '2 days',now()+interval '32 days',0,'future period','New manual rental')$$,
  'Super Admin can create a future subscription'
);
select is((select status from public.organizer_subscriptions where organizer_id='50000000-0000-4000-8000-000000000011' order by created_at desc limit 1),'pending','Future subscription starts pending');
select ok(public.admin_dashboard_summary() ? 'expiring_soon','Super Admin dashboard summary uses database-side metrics');
select lives_ok(
  $$select public.admin_set_organizer_status('50000000-0000-4000-8000-000000000011','suspended','Account review')$$,
  'Super Admin can suspend an Organizer with a reason'
);
select lives_ok(
  $$select public.admin_set_membership_status((select id from public.organizer_members where organizer_id='50000000-0000-4000-8000-000000000011'),false,'Access review')$$,
  'Super Admin can suspend an Organizer membership'
);
select is((select is_active from public.organizer_members where organizer_id='50000000-0000-4000-8000-000000000011'),false,'Membership status change is recorded');
select * from finish();
rollback;
