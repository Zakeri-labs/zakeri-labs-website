-- Filming price on /prices (Zakeri via Hajisha, 30 Nov 2026 23:06: +30 OMR on top of a package for a 4-5 hour shoot).
-- Only where the row still holds the original text, so an edit made in the admin panel is kept.

update public.site_content set value = jsonb_set(value, '{en,groups.2.items.0.name}', to_jsonb('On-site filming, added to your package'::text)), updated_by = 'migration'
  where id = 'prices' and value->'en'->>'groups.2.items.0.name' = 'On-site filming (camera team)';
update public.site_content set value = jsonb_set(value, '{en,groups.2.items.0.price}', to_jsonb('30'::text)), updated_by = 'migration'
  where id = 'prices' and value->'en'->>'groups.2.items.0.price' = '';
update public.site_content set value = jsonb_set(value, '{en,groups.2.items.0.unit}', to_jsonb('4–5 hour shoot'::text)), updated_by = 'migration'
  where id = 'prices' and value->'en'->>'groups.2.items.0.unit' = 'Quoted per shoot';
update public.site_content set value = jsonb_set(value, '{ar,groups.2.items.0.name}', to_jsonb('تصوير ميداني في موقعك، إضافة على الباقة'::text)), updated_by = 'migration'
  where id = 'prices' and value->'ar'->>'groups.2.items.0.name' = 'تصوير ميداني في موقعك';
update public.site_content set value = jsonb_set(value, '{ar,groups.2.items.0.price}', to_jsonb('30'::text)), updated_by = 'migration'
  where id = 'prices' and value->'ar'->>'groups.2.items.0.price' = '';
update public.site_content set value = jsonb_set(value, '{ar,groups.2.items.0.unit}', to_jsonb('جلسة 4–5 ساعات'::text)), updated_by = 'migration'
  where id = 'prices' and value->'ar'->>'groups.2.items.0.unit' = 'السعر حسب طبيعة التصوير';
