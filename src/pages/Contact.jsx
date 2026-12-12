import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', course: 'Roblox Game Dev', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    alert("Arizangiz qabul qilindi! Tez orada bog'lanamiz 🎉")
    setForm({ name: '', phone: '', course: 'Roblox Game Dev', message: '' })
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Bog'lanish</h1>
          <p>Bepul sinov darsga yoziling!</p>
        </div>
      </div>
      <section>
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <h2 style={{ marginBottom: 16 }}>Aloqa ma'lumotlari</h2>
            <p style={{ margin: '8px 0' }}>📞 <b>+998 (55) 055-07-03</b></p>
            <p style={{ margin: '8px 0' }}>📍 Sebzor massiv 4B, Toshkent, O'zbekiston</p>
            <p style={{ margin: '8px 0' }}>📷 Instagram: @coddycamp_it_akademiya</p>
            <p style={{ margin: '8px 0' }}>🌐 coddycamp.uz</p>
          </div>
          <form className="contact" onSubmit={submit}>
            <input required placeholder="Ism familiyangiz" value={form.name} onChange={set('name')} />
            <input required placeholder="Telefon raqam: +998" value={form.phone} onChange={set('phone')} />
            <select value={form.course} onChange={set('course')}>
              {['Roblox Game Dev', 'Python', 'Web dasturlash', 'Mobil ilovalar', 'Grafik dizayn', 'Robototexnika'].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <textarea rows="4" placeholder="Xabar (ixtiyoriy)" value={form.message} onChange={set('message')} />
            <button className="btn btn-primary" type="submit">Yuborish</button>
          </form>
        </div>
      </section>
    </>
  )
}
