-- Run once in the Supabase SQL editor.
create table if not exists public.site_settings (id text primary key, value jsonb not null);
alter table public.site_settings enable row level security; -- no policies: server only

insert into storage.buckets (id, name, public) values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;
