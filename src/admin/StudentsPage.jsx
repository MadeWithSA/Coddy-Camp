import { useEffect, useState } from 'react'
import Modal from '../components/Modal.jsx'
import { COURSES } from '../data.js'
import { fetchStudents, addStudent, deleteStudent } from '../api/students.js'
import { explainError } from '../supabase.js'

const STATUSES = [
  ['Faol', 'ok'],
  ['Yangi', 'warn'],
  ['Muzlatilgan', 'warn'],
  ['Chiqib ketgan', 'bad'],
]
const kind = (s) => (STATUSES.find((x) => x[0] === s) || [0, 'ok'])[1]
const EMPTY = { name: '', age: '', course: COURSES[0].name, group_name: '', phone: '', status: 'Faol' }

export default function StudentsPage() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)

  const load = async (silent = false) => {
    if (!silent) setLoading(true)
    setError('')
    try {
      setRows(await fetchStudents())
    } catch (e) {
      setError(explainError(e))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const created = await addStudent({
        name: form.name.trim(),
        age: form.age ? Number(form.age) : null,
        course: form.course,
        group_name: form.group_name.trim(),
        phone: form.phone.trim(),
        status: form.status,
      })
      // Ism darhol jadvalda paydo bo'ladi (funksional setState — eskirgan qiymat muammosiz)
      setRows((prev) => [created, ...prev])
      setOpen(false)
      setForm(EMPTY)
      setQ('')
      load(true) // fonda bazadagi haqiqiy ro'yxat bilan sinxronlash
    } catch (err) {
      setError(explainError(err))
    } finally {
      setSaving(false)
    }
  }

  const remove = async (row) => {
    if (!window.confirm(`${row.name} ni o'chirmoqchimisiz?`)) return
    try {
      await deleteStudent(row.id)
      setRows((prev) => prev.filter((r) => r.id !== row.id))
    } catch (err) {
      setError(explainError(err))
    }
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const needle = q.toLowerCase()
  const shown = rows.filter((r) =>
    [r.name, r.age, r.course, r.group_name, r.phone, r.status].join(' ').toLowerCase().includes(needle)
  )
  const heads = ['Ism familiya', 'Yosh', 'Kurs', 'Guruh', 'Telefon', 'Holati']

  return (
    <>
      <div className="toolbar">
        <input placeholder="🔍 Qidirish..." value={q} onChange={(e) => setQ(e.target.value)} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn" style={{ background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--border)' }} onClick={() => load()}>
            ⟳ Yangilash
          </button>
          <button className="btn" onClick={() => setOpen(true)}>+ O'quvchi qo'shish</button>
        </div>
      </div>

      {error && (
        <div className="box" style={{ marginBottom: 16, borderColor: '#dc2626', color: '#dc2626' }}>
          ⚠️ {error}
        </div>
      )}

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {heads.map((h) => (
                <th key={h}>{h}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr className="empty"><td colSpan={7}>Yuklanmoqda... ⏳</td></tr>
            )}
            {!loading &&
              shown.map((r) => (
                <tr key={r.id}>
                  <td data-label={heads[0]}>{r.name}</td>
                  <td data-label={heads[1]}>{r.age ?? '—'}</td>
                  <td data-label={heads[2]}>{r.course || '—'}</td>
                  <td data-label={heads[3]}>{r.group_name || '—'}</td>
                  <td data-label={heads[4]}>{r.phone || '—'}</td>
                  <td data-label={heads[5]}><span className={'pill ' + kind(r.status)}>{r.status || '—'}</span></td>
                  <td className="act">
                    <button className="del" onClick={() => remove(r)} aria-label="O'chirish" title="O'chirish">🗑</button>
                  </td>
                </tr>
              ))}
            {!loading && shown.length === 0 && (
              <tr className="empty"><td colSpan={7}>{rows.length ? 'Hech narsa topilmadi 🔍' : "Hozircha o'quvchilar yo'q"}</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="O'quvchi qo'shish" subtitle="Ma'lumotlar Supabase'ga saqlanadi">
        <form onSubmit={submit}>
          {error && <div className="form-error">⚠️ {error}</div>}
          <label>Ism familiya<input required value={form.name} onChange={set('name')} /></label>
          <label>Yosh<input type="number" min="5" max="25" value={form.age} onChange={set('age')} /></label>
          <label>
            Kurs
            <select value={form.course} onChange={set('course')}>
              {COURSES.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          </label>
          <label>Guruh<input placeholder="PY-101" value={form.group_name} onChange={set('group_name')} /></label>
          <label>Telefon<input type="tel" placeholder="+998 90 123 45 67" value={form.phone} onChange={set('phone')} /></label>
          <label>
            Holati
            <select value={form.status} onChange={set('status')}>
              {STATUSES.map((s) => <option key={s[0]}>{s[0]}</option>)}
            </select>
          </label>
          <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saqlanmoqda...' : 'Saqlash'}</button>
        </form>
      </Modal>
    </>
  )
}
