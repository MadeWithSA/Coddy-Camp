-- Supabase > SQL Editor'da bir marta ishga tushiring.
-- Jadval nomi "Students" (katta S, qo'shtirnoq ichida) — kodda ham shunday.

create table if not exists public."Students" (
  id          bigint generated always as identity primary key,
  name        text not null,
  age         int,
  course      text,
  group_name  text,
  phone       text,
  status      text default 'Faol',
  created_at  timestamptz default now()
);

alter table public."Students" enable row level security;

-- DIQQAT: admin login saytda faqat brauzer ichida tekshiriladi, shuning uchun
-- quyidagi qoidalar jadvalni hamma uchun ochadi (o'qish/yozish/o'chirish).
-- Ishga tushirishdan oldin Supabase Auth bilan cheklang.
create policy "students read"   on public."Students" for select to anon using (true);
create policy "students insert" on public."Students" for insert to anon with check (true);
create policy "students delete" on public."Students" for delete to anon using (true);
