# CoddyCamp IT Academy — React sayt

Vite + React + React Router (qo'shimcha kutubxonalarsiz). Landing page va admin panel.

## Ishga tushirish

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tayyor sayt dist/ papkasiga
```

## Admin panel

Manzil: `/#/admin/login` — login: `salom`, parol: `0000`

## Imkoniyatlar

- Dark / Light toggle, qor yog'ishi (❄️ tugmasi bilan o'chiriladi), Yangi yil girlyandasi
- Scroll animatsiyalar, raqamlar sanog'i, "Bepul sinov dars" modal oynasi
- Admin: qidiruv, qo'shish (modal), o'chirish, mobil ko'rinishda kartochkalar va pastki menyu

## Tuzilma

- `src/pages/` — landing sahifalari
- `src/admin/` — login, sidebar, dashboard va jadval sahifalari
- `src/components/` — Logo (SVG), Snow, Garland, Modal, Reveal, CountUp ...
- `src/data.js` — kurslar, coinshop va admin demo ma'lumotlari
- `public/img/` — rasmlar

## Supabase

- `.env`: `VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY` (Vercel'da ham shu nomlar bilan qo'shing)
- `supabase/students.sql` — "Students" jadvalini yaratish (SQL Editor'da ishga tushiring)
- `src/supabase.js` — klient, `src/api/students.js` — o'qish/yozish/o'chirish
- Admin → O'quvchilar ro'yxati jadvali shu orqali ishlaydi
