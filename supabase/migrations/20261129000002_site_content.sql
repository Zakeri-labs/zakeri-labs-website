-- Editable site data of omanai.tech in the CRM Supabase (Hossein, 29 Nov 2026: everything an editor changes
-- lives in the database, not in GitHub). One row per document:
--   'redirects'          { items: [{ from, to, permanent }] }       read by middleware.ts
--   '<page id>'          { en: {path: text}, ar: {...}, rows, noindex, canonical, ogImage }   (stage 2)
--   '_images'            { <image key>: { src, width, height } }    (stage 3)
-- Access: service role only (RLS on, no policies), like site_articles. Writers: admin.omanai.tech.

create table if not exists public.site_content (
  id          text primary key check (id ~ '^[a-z0-9_][a-z0-9_/-]{0,120}$'),
  value       jsonb not null check (jsonb_typeof(value) = 'object'),
  updated_by  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists site_content_touch on public.site_content;
create trigger site_content_touch before update on public.site_content
  for each row execute function public.site_articles_touch();

alter table public.site_content enable row level security;
revoke all on public.site_content from anon, authenticated;

-- Share images and replaced key visuals uploaded from the admin panel.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

-- The old-URL redirects that were written in next.config.ts, now editable in the panel (/ar variants as
-- their own rows; /fa/... still folds into English in next.config.ts first). A second run keeps edits.
insert into public.site_content (id, value, updated_by)
values ('redirects', jsonb_build_object('items', (
  select jsonb_agg(jsonb_build_object('from', f, 'to', t, 'permanent', true) order by n)
  from (values
    (1, '/pricing', '/how-we-work'), (2, '/ar/pricing', '/ar/how-we-work'),
    (3, '/case-study', '/work'), (4, '/ar/case-study', '/ar/work'),
    (5, '/insights', '/articles'), (6, '/ar/insights', '/ar/articles'),
    (7, '/selected-work', '/work'), (8, '/ar/selected-work', '/ar/work'),
    (9, '/policy', '/privacy'), (10, '/ar/policy', '/ar/privacy'),
    (11, '/videos', '/portfolio'), (12, '/ar/videos', '/ar/portfolio'),
    (13, '/privacy-policy', '/privacy'), (14, '/ar/privacy-policy', '/ar/privacy'),
    (15, '/careers', 'https://job.omanai.tech'), (16, '/jobs', 'https://job.omanai.tech'),
    (17, '/ar/careers', 'https://job.omanai.tech'), (18, '/ar/jobs', 'https://job.omanai.tech')
  ) as r(n, f, t)
)), 'migration')
on conflict (id) do nothing;
