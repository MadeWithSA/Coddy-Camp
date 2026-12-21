-- Supabase > SQL Editor. "Students topilmadi" xatosini tuzatish.

-- 1) Jadval aslida qanday nom bilan borligini ko'ring (registr muhim!):
select table_schema, table_name
from information_schema.tables
where table_name ilike 'students';

-- 2) Anon (brauzer) roliga jadvalga kirish huquqi:
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public."Students" to anon, authenticated;
-- Agar 1-so'rov "students" (kichik harf) ko'rsatsa, yuqoridagi qatorda "Students" o'rniga "students" yozing.
-- Identity ustun uchun:
grant usage, select on all sequences in schema public to anon, authenticated;

-- 3) RLS yoqilgan bo'lsa, policy'lar (mavjud bo'lsa, xato bersa e'tibor bermang):
alter table public."Students" enable row level security;
drop policy if exists "students read" on public."Students";
drop policy if exists "students insert" on public."Students";
drop policy if exists "students delete" on public."Students";
create policy "students read"   on public."Students" for select to anon using (true);
create policy "students insert" on public."Students" for insert to anon with check (true);
create policy "students delete" on public."Students" for delete to anon using (true);

-- 4) API (PostgREST) sxema keshini yangilash — jadval yangi yaratilgan bo'lsa SHART:
notify pgrst, 'reload schema';
