-- Himalaya Folk: lock down database access
-- Run once: Supabase dashboard -> SQL Editor -> New query -> paste all of this -> Run.
--
-- Why: the old "Service role full access" rules had no "to service_role", so they applied
-- to everyone. Anyone with the site's public (anon) key could read submissions and
-- newsletter emails, see drafts, and edit or delete songs.
--
-- Safe for the website: every read and write the site does goes through the server with
-- the service role key, which bypasses these rules. After this, the public key can read
-- published songs and nothing else.

begin;

-- 1. Remove every existing rule on the four tables.
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('songs', 'submissions', 'newsletter_subscribers', 'folk_songs')
  loop
    execute format('drop policy if exists %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

-- 2. Row level security on for all four.
alter table public.songs                  enable row level security;
alter table public.submissions            enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.folk_songs             enable row level security;

-- 3. Belt and braces: the public roles may not write anywhere, and may not read
--    submissions or subscribers at all, even if a loose rule is added later.
revoke insert, update, delete, truncate on public.songs, public.folk_songs from anon, authenticated;
revoke all on public.submissions, public.newsletter_subscribers from anon, authenticated;

-- 4. The only public rules: read published songs.
create policy "Public can read published songs"
  on public.songs for select to anon, authenticated
  using (status = 'published');

create policy "Public can read published folk songs"
  on public.folk_songs for select to anon, authenticated
  using (status = 'published');

-- 5. Images: drop any rule that lets the public upload, replace or delete files in
--    song-images. Images stay viewable because the bucket itself is public.
do $$
declare p record;
begin
  for p in
    select policyname from pg_policies
    where schemaname = 'storage' and tablename = 'objects'
      and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
      and roles && array['public', 'anon', 'authenticated']::name[]
      and (coalesce(qual, '') || coalesce(with_check, '')) like '%song-images%'
  loop
    execute format('drop policy if exists %I on storage.objects', p.policyname);
  end loop;
end $$;

commit;

-- 6. What is left (should be the two "Public can read..." rules, plus any storage
--    read rules). Shown in the results panel.
select schemaname, tablename, policyname, cmd, roles
from pg_policies
where schemaname in ('public', 'storage')
order by schemaname, tablename, policyname;
