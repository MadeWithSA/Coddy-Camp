import { createClient } from '@supabase/supabase-js'

// Qiymatni tozalash: bo'sh joy, qo'shtirnoq, Markdown [..](..) va oxiridagi "/" olib tashlanadi
const clean = (v) => {
  let s = String(v || '').trim().replace(/^["']|["']$/g, '')
  const md = s.match(/\((https?:\/\/[^)]+)\)/) // "[url](url)" ko'rinishida qo'yilgan bo'lsa
  if (md) s = md[1]
  return s.replace(/^\[|\]$/g, '').replace(/\/+$/, '')
}

// .env / Vercel o'zgaruvchilari bo'lmasa ham ishlashi uchun zaxira qiymatlar.
// Publishable key brauzer uchun mo'ljallangan (maxfiy emas); ruxsat RLS qoidalari bilan boshqariladi.
const FALLBACK_URL = 'https://lighhgdoeiqpyycuvfpy.supabase.co'
const FALLBACK_KEY = 'sb_publishable_ehMeGCeSO5Lq9n-pbt5DxA_TiL-1dvx'

const url = clean(import.meta.env.VITE_SUPABASE_URL) || FALLBACK_URL
const key = clean(import.meta.env.VITE_SUPABASE_KEY) || FALLBACK_KEY

// Sxema aniq ko'rsatilgan: public. Sessiya saqlanmaydi (faqat anon kalit ishlatiladi)
export const supabase = createClient(url, key, {
  db: { schema: 'public' },
  auth: { persistSession: false, autoRefreshToken: false },
})

// Foydalanuvchiga tushunarli xato matni
export function explainError(err) {
  const msg = (err && err.message) || String(err || '')
  if (/failed to fetch|networkerror|load failed/i.test(msg))
    return "Supabase'ga ulanib bo'lmadi: internetni, VPN/reklama blokerini va Supabase loyihasi to'xtab qolmaganini (Paused) tekshiring."
  if (/relation .* does not exist|could not find the table|schema cache|PGRST205/i.test(msg + ' ' + ((err && err.code) || '')))
    return "Students jadvali API'da topilmadi. Supabase SQL Editor'da supabase/fix-schema.sql faylini ishga tushiring (jadval nomi va schema cache tekshiriladi), keyin sahifani yangilang."
  if (/row-level security|permission denied|42501/i.test(msg))
    return "Ruxsat yo'q (RLS). supabase/students.sql dagi policy'larni ishga tushiring."
  if (/column .* does not exist|could not find the .* column/i.test(msg))
    return "Jadvalda ustun yetishmayapti: " + msg
  return msg || "Noma'lum xato"
}
