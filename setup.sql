-- مستودع الفوائد: هذا الملف للتوثيق فقط. القاعدة أُنشئت وضُبطت مباشرة في مشروع Supabase «mustawda-alfawaid».
create table if not exists public.fawaid (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  text text not null,
  type text default 'أخرى', source text default '', topic text default '', tags text default '',
  fav boolean default false, created bigint default 0, next bigint default 0, step int default 0,
  field text default 'عام', degree text default 'خاطرتي', author text default '', volume text default '',
  links jsonb default '[]'::jsonb, idea boolean default false,
  title text default '', notebook text default '', source_app text default '', source_ref text,
  analysis jsonb, analyzed_at bigint
);
create index if not exists fawaid_user_idx on public.fawaid(user_id);
create unique index if not exists fawaid_source_uniq on public.fawaid(user_id, source_app, source_ref) where source_ref is not null;
alter table public.fawaid enable row level security;
create policy "own rows select" on public.fawaid for select using ((select auth.uid()) = user_id);
create policy "own rows insert" on public.fawaid for insert with check ((select auth.uid()) = user_id);
create policy "own rows update" on public.fawaid for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows delete" on public.fawaid for delete using ((select auth.uid()) = user_id);
create table if not exists public.import_notes (
  source_ref text primary key, notebook text not null, title text default '', body text not null,
  created_at timestamptz, updated_at timestamptz, tags text default '', imported_at timestamptz default now()
);
alter table public.import_notes enable row level security; -- مقفل عن المتصفح عمداً
