import { supabase } from '../supabase.js'

// Supabase'dagi "Students" jadvali (nomi katta harf bilan, aynan shunday yozilishi shart)
const TABLE = 'Students'

export async function fetchStudents() {
  const { data, error } = await supabase.from(TABLE).select('*').order('created_at', { ascending: false })
  if (error) throw error
  return data || []
}

export async function addStudent(student) {
  const { data, error } = await supabase.from(TABLE).insert(student).select().single()
  if (error) throw error
  return data
}

export async function deleteStudent(id) {
  const { error } = await supabase.from(TABLE).delete().eq('id', id)
  if (error) throw error
}
