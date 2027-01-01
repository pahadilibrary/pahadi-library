-- Stories and lore shared through himalayafolk.com/contribute/story
--
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run again.
--
-- Like submissions, only the website's server (service role key) reads or
-- writes this table. The public (anon) key gets no access at all.

create table if not exists public.story_submissions (
  id uuid default gen_random_uuid() primary key,
  story_text text default '',          -- the story in Hindi or English
  story_native text default '',        -- the story in their own language
  native_language text default '',     -- which language that is, in their words
  contributor_name text default '',
  region text default '',
  instagram text default '',
  email text default '',
  tag_on_instagram boolean,            -- null when they did not answer
  credit_on_site boolean,              -- may we show their name and region on the site
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text default '',
  created_at timestamptz default now()
);

alter table public.story_submissions enable row level security;
revoke all on public.story_submissions from anon, authenticated;

create index if not exists idx_story_submissions_status on public.story_submissions (status);
create index if not exists idx_story_submissions_created on public.story_submissions (created_at desc);
