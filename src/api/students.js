import { supabase } from '../supabase.js'

// Supabase'dagi "Students" jadvali (katta S — aynan shunday yozilishi shart)
const TABLE = 'Students'

export async function fetchStudents() {
  let res = await supabase.from(TABLE).select('*').order('created_at', { ascending: false })
  // created_at ustuni bo'lmasa — saralashsiz qayta urinish
  if (res.error && /created_at/i.test(res.error.message || '')) res = await supabase.from(TABLE).select('*')
  if (res.error) throw res.error
  return res.data || []
}

// Qo'shilgan qatorni qaytaradi (qaytmasa ham, kiritilgan ma'lumot asosida yaratadi)
export async function addStudent(student) {
  const { data, error } = await supabase.from(TABLE).insert([student]).select()
  if (error) throw error
  return (data && data[0]) || { ...student, id: 'tmp-' + Date.now() }
}

export async function deleteStudent(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) throw error
}
