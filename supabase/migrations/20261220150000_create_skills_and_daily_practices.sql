-- Skills catalog and the daily "heute geübt" marks.

create table public.skills (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  steps text[] not null default '{}',
  duration_minutes integer not null check (duration_minutes > 0),
  position integer not null unique,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.skills enable row level security;

create policy "Signed-in users can read active skills"
  on public.skills for select
  to authenticated
  using (is_active);

create table public.daily_practices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  skill_id uuid not null references public.skills (id),
  practised_on date not null,
  created_at timestamptz not null default now(),
  unique (user_id, practised_on)
);

create index daily_practices_skill_id_idx on public.daily_practices (skill_id);

alter table public.daily_practices enable row level security;

create policy "Users can read their own practices"
  on public.daily_practices for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "Users can add their own practices"
  on public.daily_practices for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "Users can delete their own practices"
  on public.daily_practices for delete
  to authenticated
  using ((select auth.uid()) = user_id);
