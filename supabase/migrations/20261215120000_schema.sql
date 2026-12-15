-- Master Sound: catalog, sets, requests, settings, admins + RLS + storage.
-- Public (anon) may read active catalog data and settings, and insert requests.
-- Everything else requires an authenticated user listed in public.admins.

-- ---------- Tables ----------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug in ('SOUND','LIGHT','FX','STAGE','TRUSS','SCREEN')),
  name_ka text not null,
  sort int not null default 0
);

create table public.equipment (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories(id) on delete restrict,
  brand text,
  model text,
  badge text not null default '',          -- Latin label in the tech rider (JBL VTX A12, Wash MH, …)
  name_ka text not null,
  specs text[] not null default '{}',
  description_ka text not null default '',
  image_url text,
  price_from numeric(10,2) check (price_from is null or price_from >= 0),
  quantity int not null default 1 check (quantity >= 0),
  is_active boolean not null default true,
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index equipment_category_sort on public.equipment (category_id, sort);

create table public.sets (
  id uuid primary key default gen_random_uuid(),
  code text not null unique check (code in ('S','M','L')),
  name text not null,
  audience_ka text not null default '',
  screen_ka text not null default '',
  stage_ka text not null default '',
  roof_ka text not null default '',
  light_ka text not null default '',
  sound_ka text not null default '',
  short_ka text[] not null default '{}',   -- short values under the 5 console faders
  price_from numeric(10,2) check (price_from is null or price_from >= 0),
  is_featured boolean not null default false,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);

create table public.requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event_type text not null check (char_length(event_type) <= 60),
  event_date date,
  place text check (char_length(place) <= 200),
  guests int check (guests is null or guests > 0),
  services text[] not null default '{}' check (cardinality(services) <= 10),
  set_code text check (set_code is null or set_code in ('S','M','L')),
  equipment text[] not null default '{}' check (cardinality(equipment) <= 30),
  name text check (char_length(name) <= 120),
  phone text check (char_length(phone) <= 40),
  note text check (char_length(note) <= 2000),
  status text not null default 'new' check (status in ('new','contacted','confirmed','done','cancelled'))
);
create index requests_created_at on public.requests (created_at desc);
create index requests_status on public.requests (status);

create table public.settings (
  key text primary key check (key in ('whatsapp','phone2','instagram','facebook','tiktok')),
  value text not null default ''
);

-- Admin allow-list (matched against the signed-in user's email).
create table public.admins (
  email text primary key check (email = lower(email))
);

-- ---------- Helpers ----------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admins a
    where a.email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;
revoke execute on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;
create trigger equipment_touch before update on public.equipment
  for each row execute function public.touch_updated_at();
create trigger sets_touch before update on public.sets
  for each row execute function public.touch_updated_at();

-- ---------- Grants (RLS below does the real filtering) ----------
revoke all on public.categories, public.equipment, public.sets, public.requests, public.settings, public.admins from anon, authenticated;
grant select on public.categories, public.equipment, public.sets, public.settings to anon, authenticated;
grant insert on public.requests to anon, authenticated;
grant insert, update, delete on public.categories, public.equipment, public.sets, public.settings to authenticated;
grant select, update, delete on public.requests to authenticated;
grant select on public.admins to authenticated;

-- ---------- Row Level Security ----------
alter table public.categories enable row level security;
alter table public.equipment  enable row level security;
alter table public.sets       enable row level security;
alter table public.requests   enable row level security;
alter table public.settings   enable row level security;
alter table public.admins     enable row level security;

-- Public reads
create policy "categories: public read" on public.categories for select to anon, authenticated using (true);
create policy "equipment: public read active" on public.equipment for select to anon, authenticated
  using (is_active or (select public.is_admin()));
create policy "sets: public read" on public.sets for select to anon, authenticated using (true);
create policy "settings: public read" on public.settings for select to anon, authenticated using (true);

-- Public may only create new requests
create policy "requests: public insert" on public.requests for insert to anon, authenticated
  with check (status = 'new');

-- Admin writes
create policy "categories: admin write" on public.categories for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "equipment: admin write" on public.equipment for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "sets: admin write" on public.sets for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "settings: admin write" on public.settings for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "requests: admin read" on public.requests for select to authenticated
  using ((select public.is_admin()));
create policy "requests: admin update" on public.requests for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "requests: admin delete" on public.requests for delete to authenticated
  using ((select public.is_admin()));
create policy "admins: admin read" on public.admins for select to authenticated
  using ((select public.is_admin()));

-- ---------- Storage: equipment photos (public read, admin write) ----------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('equipment', 'equipment', true, 5242880, array['image/jpeg','image/png','image/webp','image/avif'])
on conflict (id) do update set public = excluded.public,
  file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

create policy "equipment photos: admin read" on storage.objects for select to authenticated
  using (bucket_id = 'equipment' and (select public.is_admin()));
create policy "equipment photos: admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'equipment' and (select public.is_admin()));
create policy "equipment photos: admin update" on storage.objects for update to authenticated
  using (bucket_id = 'equipment' and (select public.is_admin()));
create policy "equipment photos: admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'equipment' and (select public.is_admin()));

-- Admin emails are NOT stored in this file. After applying, run once:
--   insert into public.admins (email) values ('you@example.com');
