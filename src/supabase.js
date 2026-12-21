import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_KEY

if (!url || !key) {
  console.warn('Supabase: VITE_SUPABASE_URL yoki VITE_SUPABASE_KEY topilmadi (.env faylini tekshiring)')
}

// Publishable key brauzerda ishlatish uchun mo'ljallangan; ruxsatlar Supabase'dagi RLS qoidalari bilan boshqariladi
export const supabase = createClient(url || 'http://localhost', key || 'missing')
