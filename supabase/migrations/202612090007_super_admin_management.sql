-- TarkamPro Phase 5: audited Super Admin operations.
-- Mutations are transactional RPCs and independently verify the caller role.

alter table public.organizer_subscriptions
  drop constraint organizer_subscriptions_status_check,
  add constraint organizer_subscriptions_status_check
    check (status in ('pending', 'active', 'expired', 'suspended', 'cancelled'));

drop function if exists public.admin_update_organizer(uuid,text,text,text,text,text);
create or replace function public.admin_update_organizer(
  target_id uuid,
  organizer_name text,
  organizer_contact_name text,
  organizer_phone text,
  postal_address text,
  reason_text text
) returns void
language plpgsql security definer set search_path = ''
as $$
declare old_row public.organizers%rowtype;
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  if length(trim(coalesce(reason_text, ''))) < 3 then raise exception 'A reason is required.' using errcode = '22023'; end if;
  if length(trim(coalesce(organizer_name, ''))) = 0 then raise exception 'Organizer name is required.' using errcode = '22023'; end if;
  select * into old_row from public.organizers where id = target_id for update;
  if not found then raise exception 'Organizer not found.' using errcode = 'P0002'; end if;
  update public.organizers as o set name = trim(organizer_name), contact_name = nullif(trim(organizer_contact_name), ''),
    phone = nullif(trim(organizer_phone), ''), address = nullif(trim(postal_address), '') where o.id = target_id;
  insert into public.audit_logs(organizer_id, actor_id, entity_type, entity_id, action, old_data, new_data, reason)
  values (target_id, auth.uid(), 'organizer', target_id, 'organizer.updated',
    jsonb_build_object('name',old_row.name,'contact_name',old_row.contact_name,'phone',old_row.phone,'address',old_row.address),
    jsonb_build_object('name',trim(organizer_name),'contact_name',nullif(trim(organizer_contact_name),''),'phone',nullif(trim(organizer_phone),''),'address',nullif(trim(postal_address),'')), trim(reason_text));
end;
$$;

create or replace function public.admin_set_organizer_status(target_id uuid, next_status text, reason_text text)
returns void language plpgsql security definer set search_path = ''
as $$
declare previous_status text;
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  if next_status not in ('active','suspended') then raise exception 'Invalid organizer status.' using errcode = '22023'; end if;
  if length(trim(coalesce(reason_text,''))) < 3 then raise exception 'A reason is required.' using errcode = '22023'; end if;
  select status into previous_status from public.organizers where id=target_id for update;
  if not found then raise exception 'Organizer not found.' using errcode = 'P0002'; end if;
  update public.organizers set status = next_status where id = target_id;
  insert into public.audit_logs(organizer_id,actor_id,entity_type,entity_id,action,old_data,new_data,reason)
  values(target_id,auth.uid(),'organizer',target_id,'organizer.'||next_status,jsonb_build_object('status',previous_status),jsonb_build_object('status',next_status),trim(reason_text));
end;
$$;

create or replace function public.admin_set_membership_status(target_membership_id uuid, active_value boolean, reason_text text)
returns void language plpgsql security definer set search_path = ''
as $$
declare old_row public.organizer_members%rowtype;
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  if active_value is null or length(trim(coalesce(reason_text,''))) < 3 then raise exception 'A valid status and reason are required.' using errcode = '22023'; end if;
  select * into old_row from public.organizer_members where id=target_membership_id for update;
  if not found then raise exception 'Organizer membership not found.' using errcode = 'P0002'; end if;
  update public.organizer_members set is_active=active_value where id=target_membership_id;
  insert into public.audit_logs(organizer_id,actor_id,entity_type,entity_id,action,old_data,new_data,reason)
    values(old_row.organizer_id,auth.uid(),'organizer_member',target_membership_id,
      case when active_value then 'organizer_member.activated' else 'organizer_member.suspended' end,
      jsonb_build_object('user_id',old_row.user_id,'is_active',old_row.is_active),
      jsonb_build_object('user_id',old_row.user_id,'is_active',active_value),trim(reason_text));
end;
$$;

create or replace function public.admin_create_subscription(
  target_id uuid, start_time timestamptz, expiry_time timestamptz, amount_value numeric, note_text text, reason_text text
) returns uuid language plpgsql security definer set search_path = ''
as $$
declare new_id uuid; old_subscription jsonb;
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  if length(trim(coalesce(reason_text,''))) < 3 then raise exception 'A reason is required.' using errcode = '22023'; end if;
  if start_time is null or expiry_time is null or expiry_time <= start_time then raise exception 'Invalid subscription period.' using errcode = '22023'; end if;
  if amount_value is not null and amount_value < 0 then raise exception 'Invalid amount.' using errcode = '22023'; end if;
  perform 1 from public.organizers where id = target_id for update;
  if not found then raise exception 'Organizer not found.' using errcode = 'P0002'; end if;
  select jsonb_agg(jsonb_build_object('id',id,'start_at',start_at,'expires_at',expires_at,'status',status)) into old_subscription
    from public.organizer_subscriptions where organizer_id = target_id and status in ('active','pending');
  update public.organizer_subscriptions set status = 'expired'
    where organizer_id = target_id and status in ('active','pending');
  insert into public.organizer_subscriptions(organizer_id,start_at,expires_at,status,amount,notes,created_by)
    values(target_id,start_time,expiry_time,case when start_time > now() then 'pending' else 'active' end,amount_value,nullif(trim(note_text),''),auth.uid()) returning id into new_id;
  insert into public.audit_logs(organizer_id,actor_id,entity_type,entity_id,action,old_data,new_data,reason)
    values(target_id,auth.uid(),'subscription',new_id,'subscription.created',jsonb_build_object('subscriptions',coalesce(old_subscription,'[]'::jsonb)),
      jsonb_build_object('start_at',start_time,'expires_at',expiry_time,'status',case when start_time > now() then 'pending' else 'active' end,'amount',amount_value),trim(reason_text));
  return new_id;
end;
$$;

create or replace function public.admin_dashboard_summary()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  return jsonb_build_object(
    'total_organizers',(select count(*) from public.organizers),
    'active_organizers',(select count(*) from public.organizers where status='active'),
    'suspended_organizers',(select count(*) from public.organizers where status='suspended'),
    'total_tournaments',(select count(*) from public.tournaments),
    'active_tournaments',(select count(*) from public.tournaments where status='ongoing'),
    'active_subscriptions',(select count(*) from public.organizer_subscriptions where status='active' and now() >= start_at and now() < expires_at),
    'pending_subscriptions',(select count(*) from public.organizer_subscriptions where status='pending'),
    'expired_subscriptions',(select count(*) from public.organizer_subscriptions where status='expired' or (status in ('active','pending') and expires_at <= now())),
    'suspended_subscriptions',(select count(*) from public.organizer_subscriptions where status='suspended'),
    'expiring_soon',(select coalesce(jsonb_agg(jsonb_build_object('id',s.id,'organizer_id',s.organizer_id,'start_at',s.start_at,'expires_at',s.expires_at,'status',s.status,'organizer_name',o.name) order by s.expires_at),'[]'::jsonb)
      from public.organizer_subscriptions s join public.organizers o on o.id=s.organizer_id
      where s.status in ('active','pending') and s.expires_at > now() and s.expires_at <= now()+interval '30 days')
  );
end;
$$;

create or replace function public.admin_organizer_list()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  return (select coalesce(jsonb_agg(jsonb_build_object(
    'id',o.id,'name',o.name,'slug',o.slug,'contact_name',o.contact_name,'email',o.email,'phone',o.phone,'address',o.address,
    'status',o.status,'created_at',o.created_at,'subscription_status',case
      when s.id is null then 'none' when s.status='cancelled' then 'cancelled' when s.status='suspended' then 'suspended'
      when s.expires_at<=now() then 'expired' when s.start_at>now() then 'pending' else 'active' end,
    'start_at',s.start_at,'expires_at',s.expires_at,'tournament_count',coalesce(tc.total,0)
  ) order by o.name),'[]'::jsonb)
  from public.organizers o
  left join lateral (select ss.id,ss.start_at,ss.expires_at,ss.status from public.organizer_subscriptions ss
    where ss.organizer_id=o.id order by ss.start_at desc,ss.created_at desc limit 1) s on true
  left join lateral (select count(*)::integer as total from public.tournaments t where t.organizer_id=o.id) tc on true);
end;
$$;

create or replace function public.organizer_subscription_is_current(target_organizer_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.organizer_subscriptions s
    where s.organizer_id=target_organizer_id and s.status in ('active','pending')
      and now() >= s.start_at and now() < s.expires_at);
$$;

create or replace function public.admin_set_subscription_status(target_subscription_id uuid, next_status text, reason_text text)
returns void language plpgsql security definer set search_path = ''
as $$
declare old_row public.organizer_subscriptions%rowtype;
begin
  if not public.is_super_admin() then raise exception 'Super Admin access required.' using errcode = '42501'; end if;
  if next_status not in ('active','suspended','cancelled') then raise exception 'Invalid subscription status.' using errcode = '22023'; end if;
  if length(trim(coalesce(reason_text,''))) < 3 then raise exception 'A reason is required.' using errcode = '22023'; end if;
  select * into old_row from public.organizer_subscriptions where id=target_subscription_id for update;
  if not found then raise exception 'Subscription not found.' using errcode = 'P0002'; end if;
  if old_row.status='cancelled' then raise exception 'Cancelled subscriptions cannot be reactivated.' using errcode = '22023'; end if;
  if next_status='suspended' and old_row.status<>'active' then raise exception 'Only an active subscription can be suspended.' using errcode = '22023'; end if;
  if next_status='active' and old_row.status<>'suspended' then raise exception 'Only a suspended subscription can be reactivated.' using errcode = '22023'; end if;
  if next_status='active' and (old_row.expires_at <= now() or old_row.start_at > now()) then raise exception 'Subscription is outside its active period.' using errcode = '22023'; end if;
  update public.organizer_subscriptions set status=next_status where id=target_subscription_id;
  insert into public.audit_logs(organizer_id,actor_id,entity_type,entity_id,action,old_data,new_data,reason)
    values(old_row.organizer_id,auth.uid(),'subscription',old_row.id,'subscription.'||next_status,
      jsonb_build_object('status',old_row.status),jsonb_build_object('status',next_status),trim(reason_text));
end;
$$;

revoke all on function public.admin_update_organizer(uuid,text,text,text,text,text) from public, anon;
revoke all on function public.admin_set_organizer_status(uuid,text,text) from public, anon;
revoke all on function public.admin_set_membership_status(uuid,boolean,text) from public, anon;
revoke all on function public.admin_create_subscription(uuid,timestamptz,timestamptz,numeric,text,text) from public, anon;
revoke all on function public.admin_set_subscription_status(uuid,text,text) from public, anon;
revoke all on function public.admin_dashboard_summary() from public, anon;
revoke all on function public.admin_organizer_list() from public, anon;
revoke all on function public.organizer_subscription_is_current(uuid) from public, anon;
grant execute on function public.admin_update_organizer(uuid,text,text,text,text,text) to authenticated;
grant execute on function public.admin_set_organizer_status(uuid,text,text) to authenticated;
grant execute on function public.admin_set_membership_status(uuid,boolean,text) to authenticated;
grant execute on function public.admin_create_subscription(uuid,timestamptz,timestamptz,numeric,text,text) to authenticated;
grant execute on function public.admin_set_subscription_status(uuid,text,text) to authenticated;
grant execute on function public.admin_dashboard_summary() to authenticated;
grant execute on function public.admin_organizer_list() to authenticated;
grant execute on function public.organizer_subscription_is_current(uuid) to authenticated;
