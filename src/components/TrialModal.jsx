import { useState } from 'react'
import Modal from './Modal.jsx'
import { COURSES } from '../data.js'

// "Bepul sinov dars" uchun ariza oynasi
export default function TrialModal({ open, onClose, course }) {
  const [done, setDone] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', age: '', course: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const close = () => {
    onClose()
    setTimeout(() => {
      setDone(false)
      setForm({ name: '', phone: '', age: '', course: '' })
    }, 300)
  }

  const submit = (e) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <Modal
      open={open}
      onClose={close}
      title={done ? undefined : '🎁 Bepul sinov darsga yoziling'}
      subtitle={done ? undefined : "Ma'lumotlaringizni qoldiring, biz sizga tez orada qo'ng'iroq qilamiz."}
    >
      {done ? (
        <div className="success">
          <div className="big">🎉</div>
          <h3>Arizangiz qabul qilindi!</h3>
          <p>Tez orada menejerimiz siz bilan bog'lanadi.</p>
          <button className="btn btn-primary" onClick={close}>Yaxshi</button>
        </div>
      ) : (
        <form onSubmit={submit}>
          <label>
            Ism familiya
            <input required placeholder="Masalan: Aziz Karimov" value={form.name} onChange={set('name')} />
          </label>
          <label>
            Telefon raqam
            <input required type="tel" placeholder="+998 90 123 45 67" value={form.phone} onChange={set('phone')} />
          </label>
          <label>
            Farzandingiz yoshi
            <input type="number" min="7" max="17" placeholder="7 – 17" value={form.age} onChange={set('age')} />
          </label>
          <label>
            Yo'nalish
            <select value={form.course || (course ? course.name : COURSES[0].name)} onChange={set('course')}>
              {COURSES.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
          </label>
          <button className="btn btn-primary btn-lg" type="submit">Yuborish</button>
        </form>
      )}
    </Modal>
  )
}
