import { supabase } from '../supabase.js'

// Jadval nomi PostgREST'da registrga sezgir: "Students" != "students".
// Avval "Students" sinab ko'riladi, topilmasa "students" — ishlagan nom eslab qolinadi.
const CANDIDATES = ['Students', 'students']
let tableName = CANDIDATES[0]

const notFound = (error) =>
  error && (error.code === 'PGRST205' || error.code === '42P01' || /could not find the table|does not exist|schema cache/i.test(error.message || ''))

// Barcha so'rovlar shu orqali: jadval topilmasa muqobil nom bilan qayta uriniladi
async function run(build) {
  let last
  const order = [tableName, ...CANDIDATES.filter((n) => n !== tableName)]
  for (const name of order) {
    const res = await build(supabase.schema('public').from(name))
    if (!notFound(res.error)) {
      if (!res.error) tableName = name
      return res
    }
    last = res
  }
  return last
}

export async function fetchStudents() {
  let res = await run((t) => t.select('*').order('created_at', { ascending: false }))
  if (res.error && /created_at/i.test(res.error.message || '')) res = await run((t) => t.select('*'))
  if (res.error) throw res.error
  return res.data || []
}

// Qo'shilgan qatorni qaytaradi (qaytmasa ham, kiritilgan ma'lumot asosida yaratadi)
export async function addStudent(student) {
  const { data, error } = await run((t) => t.insert([student]).select())
  if (error) throw error
  return (data && data[0]) || { ...student, id: 'tmp-' + Date.now() }
}

export async function deleteStudent(id) {
  const { error } = await run((t) => t.delete().eq('id', id))
  if (error) throw error
}
