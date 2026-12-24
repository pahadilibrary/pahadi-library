-- Adds the per-song language (shown on the song page and cards; blank = guess
-- from region). Safe to run more than once.
alter table public.songs add column if not exists language text;
notify pgrst, 'reload schema';
