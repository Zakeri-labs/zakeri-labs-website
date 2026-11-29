-- Articles of omanai.tech (/articles, /ar/articles), moved out of the repo (Keystatic JSON in
-- content/articles) into the CRM Supabase (Hossein, 29 Nov 2026: "everything in the database").
-- Written, NOT applied: run against the CRM Supabase project only after approval.
-- Access: service role only (RLS on, no policies), same as site_videos and site_pageviews. Writers:
--   omanai.tech  lib/articles.ts reads; /api/content-hub/webhook writes panel deliveries
--   admin.omanai.tech (idrak-jobs) /admin/articles reads and writes
-- One row per article; en and ar hold the same object Keystatic stored:
--   { title, description, seoTitle, imageAlt, body }   body = Markdoc text

create table if not exists public.site_articles (
  slug        text primary key
              check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 140),
  status      text not null default 'draft' check (status in ('draft', 'published')),
  date        date not null default current_date,
  -- /images/articles/... (old covers, still in the site repo) or the public site-articles bucket
  image       text not null check (image ~ '^(/images/articles/|https://)'),
  canonical   text check (canonical ~ '^https://'),
  noindex     boolean not null default false,
  related     jsonb not null default '[]'::jsonb check (jsonb_typeof(related) = 'array'),
  en          jsonb not null check (char_length(en ->> 'title') between 1 and 300 and en ? 'body'),
  ar          jsonb not null check (char_length(ar ->> 'title') between 1 and 300 and ar ? 'body'),
  -- content-hub (ch.ghcompany.ir): the panel's article id, and the hash of what the connector last
  -- wrote. A row whose content no longer hashes to hub_hash was edited by a person: the panel stops.
  hub_id      uuid unique,
  hub_hash    text,
  updated_by  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists site_articles_public_idx on public.site_articles (status, date desc);

create or replace function public.site_articles_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists site_articles_touch on public.site_articles;
create trigger site_articles_touch before update on public.site_articles
  for each row execute function public.site_articles_touch();

alter table public.site_articles enable row level security;
revoke all on public.site_articles from anon, authenticated;

-- Covers and inline images. Public: the site shows them by plain URL (next/image allows this path).
-- Uploads only from servers with the service role.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-articles', 'site-articles', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;
