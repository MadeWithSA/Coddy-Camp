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

export const supabase = createClient(url, key)

// Foydalanuvchiga tushunarli xato matni
export function explainError(err) {
  const msg = (err && err.message) || String(err || '')
  if (/failed to fetch|networkerror|load failed/i.test(msg))
    return "Supabase'ga ulanib bo'lmadi: internetni, VPN/reklama blokerini va Supabase loyihasi to'xtab qolmaganini (Paused) tekshiring."
  if (/relation .* does not exist|could not find the table|schema cache/i.test(msg))
    return "\"Students\" jadvali topilmadi. supabase/students.sql faylini SQL Editor'da ishga tushiring."
  if (/row-level security|permission denied|42501/i.test(msg))
    return "Ruxsat yo'q (RLS). supabase/students.sql dagi policy'larni ishga tushiring."
  if (/column .* does not exist|could not find the .* column/i.test(msg))
    return "Jadvalda ustun yetishmayapti: " + msg
  return msg || "Noma'lum xato"
}
