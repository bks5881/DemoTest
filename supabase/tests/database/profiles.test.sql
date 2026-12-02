begin;
select plan(11);

-- Two users. The trigger should give each a profile.
insert into auth.users (id, email) values
  ('11111111-1111-1111-1111-111111111111', 'ana@example.test'),
  ('22222222-2222-2222-2222-222222222222', 'ben@example.test');

select is(
  (select count(*) from public.profiles
   where id in ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222')),
  2::bigint,
  'a profile is created for every new user'
);

select ok(
  (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass),
  'row-level security is enabled on profiles'
);

-- Act as Ana.
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}', true);

select results_eq(
  'select id from public.profiles',
  $$values ('11111111-1111-1111-1111-111111111111'::uuid)$$,
  'a user sees only their own profile'
);

select lives_ok(
  $$update public.profiles set display_name = 'Ana' where id = '11111111-1111-1111-1111-111111111111'$$,
  'a user can change their own display name'
);

select is(
  (select display_name from public.profiles where id = '11111111-1111-1111-1111-111111111111'),
  'Ana',
  'the display name change is saved'
);

update public.profiles set display_name = 'Hacked' where id = '22222222-2222-2222-2222-222222222222';

select throws_ok(
  $$update public.profiles set has_lifetime = true where id = '11111111-1111-1111-1111-111111111111'$$,
  '42501',
  null,
  'a user cannot grant themselves the lifetime purchase'
);

select throws_ok(
  $$insert into public.profiles (id) values ('33333333-3333-3333-3333-333333333333')$$,
  '42501',
  null,
  'a user cannot insert profiles directly'
);

select throws_ok(
  $$delete from public.profiles where id = '11111111-1111-1111-1111-111111111111'$$,
  '42501',
  null,
  'a user cannot delete profiles directly'
);

select throws_ok(
  $$update public.profiles set display_name = '   ' where id = '11111111-1111-1111-1111-111111111111'$$,
  '23514',
  null,
  'a blank display name is rejected'
);

-- Back to the superuser to look at Ben's row unfiltered.
reset role;

select is(
  (select display_name from public.profiles where id = '22222222-2222-2222-2222-222222222222'),
  null,
  'a user cannot change another user''s profile'
);

-- Signed-out visitors see nothing.
set local role anon;
select throws_ok(
  'select * from public.profiles',
  '42501',
  null,
  'signed-out visitors cannot read profiles'
);

select * from finish();
rollback;
