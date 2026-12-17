-- Selah Bible: initial account-owned study storage.
-- This migration is a reviewed schema proposal only. It has NOT been applied
-- to any Supabase project. Apply only after configuring and reviewing the project.

create table if not exists public.study_records (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  passage_key text not null check (char_length(passage_key) between 1 and 120),
  reference text not null check (char_length(reference) between 1 and 160),
  translation text not null check (translation in ('KJV', 'BSB', 'LSG')),
  verse_text text not null default '',
  bookmarked boolean not null default false,
  highlight text not null default '' check (highlight in ('', 'yellow', 'green', 'blue', 'pink')),
  note text not null default '' check (char_length(note) <= 20000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, passage_key, translation)
);

create index if not exists study_records_user_updated_idx
  on public.study_records (user_id, updated_at desc);

create table if not exists public.reading_plan_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_id text not null check (plan_id in ('prayer-7', 'gospel-30', 'growth-21')),
  completed_days integer[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, plan_id),
  check (
    (plan_id = 'prayer-7' and completed_days <@ array[1,2,3,4,5,6,7]::integer[])
    or (plan_id = 'gospel-30' and completed_days <@ array[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]::integer[])
    or (plan_id = 'growth-21' and completed_days <@ array[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]::integer[])
  )
);

create index if not exists reading_plan_progress_user_idx
  on public.reading_plan_progress (user_id);

alter table public.study_records enable row level security;
alter table public.reading_plan_progress enable row level security;

-- A signed-in person can access only records whose owner is their auth.uid().
drop policy if exists "Users manage their own study records" on public.study_records;
create policy "Users manage their own study records"
  on public.study_records
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users manage their own reading progress" on public.reading_plan_progress;
create policy "Users manage their own reading progress"
  on public.reading_plan_progress
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

revoke all on public.study_records from anon;
revoke all on public.reading_plan_progress from anon;
grant select, insert, update, delete on public.study_records to authenticated;
grant select, insert, update, delete on public.reading_plan_progress to authenticated;
