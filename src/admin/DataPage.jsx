import { useState } from 'react'
import Modal from '../components/Modal.jsx'

const text = (c) => (Array.isArray(c) ? c[0] : c)

// Umumiy jadval sahifasi: qidiruv, qo'shish (modal) va o'chirish
export default function DataPage({ data }) {
  const [rows, setRows] = useState(data.rows)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({})

  const statusIdx = data.heads.indexOf('Holati')
  const statuses = data.statuses || []

  const nextId = () => {
    const nums = rows.map((r) => parseInt(String(r[0]).replace(/\D/g, ''), 10)).filter((n) => !Number.isNaN(n))
    return '#' + ((nums.length ? Math.max(...nums) : 1000) + 1)
  }

  const openForm = () => {
    const init = {}
    data.heads.forEach((h) => {
      if (h === 'Holati') init[h] = statuses.length ? statuses[0][0] : ''
      else if (h === 'ID') init[h] = nextId()
      else init[h] = ''
    })
    setForm(init)
    setOpen(true)
  }

  const submit = (e) => {
    e.preventDefault()
    const row = data.heads.map((h) => {
      if (h === 'Holati') {
        const found = statuses.find((s) => s[0] === form[h]) || statuses[0]
        return found || [form[h] || '—', 'ok']
      }
      return form[h] || '—'
    })
    setRows([row, ...rows])
    setOpen(false)
  }

  const remove = (idx) => {
    if (window.confirm("Rostdan ham o'chirmoqchimisiz?")) setRows(rows.filter((_, i) => i !== idx))
  }

  const shown = rows
    .map((r, idx) => ({ r, idx }))
    .filter(({ r }) => r.map(text).join(' ').toLowerCase().includes(q.toLowerCase()))

  return (
    <>
      <div className="toolbar">
        <input placeholder="🔍 Qidirish..." value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" onClick={openForm}>+ {data.addLabel}</button>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {data.heads.map((h) => (
                <th key={h}>{h}</th>
              ))}
              <th />
            </tr>
          </thead>
          <tbody>
            {shown.map(({ r, idx }) => (
              <tr key={idx + '-' + text(r[0])}>
                {r.map((c, j) => (
                  <td key={j} data-label={data.heads[j]}>
                    {Array.isArray(c) ? <span className={'pill ' + c[1]}>{c[0]}</span> : c}
                  </td>
                ))}
                <td className="act">
                  <button className="del" onClick={() => remove(idx)} title="O'chirish" aria-label="O'chirish">🗑</button>
                </td>
              </tr>
            ))}
            {shown.length === 0 && (
              <tr className="empty">
                <td colSpan={data.heads.length + 1}>Hech narsa topilmadi 🔍</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={data.addLabel} subtitle="Ma'lumotlarni to'ldiring">
        <form onSubmit={submit}>
          {data.heads.map((h, i) =>
            i === statusIdx && statuses.length ? (
              <label key={h}>
                {h}
                <select value={form[h] || ''} onChange={(e) => setForm({ ...form, [h]: e.target.value })}>
                  {statuses.map((s) => (
                    <option key={s[0]}>{s[0]}</option>
                  ))}
                </select>
              </label>
            ) : (
              <label key={h}>
                {h}
                <input
                  required={i === 0}
                  value={form[h] || ''}
                  onChange={(e) => setForm({ ...form, [h]: e.target.value })}
                />
              </label>
            )
          )}
          <button className="btn btn-primary" type="submit">Saqlash</button>
        </form>
      </Modal>
    </>
  )
}
