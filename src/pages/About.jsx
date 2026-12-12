import Reveal from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import { IMG } from '../components/SiteLayout.jsx'

const STATS = [
  { to: 3000, suffix: '+', label: "O'quvchilar" },
  { to: 6, suffix: ' ta', label: 'Filial' },
  { to: 8, suffix: '+', label: "Yo'nalish" },
  { to: 17, suffix: ' yosh', label: 'Gacha bolalar uchun' },
]

export default function About() {
  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Biz haqimizda</h1>
          <p>CoddyCamp — bolalar uchun zamonaviy IT akademiya</p>
        </div>
      </div>

      <section>
        <div className="container split">
          <Reveal>
            <h2 style={{ marginBottom: 14 }}>Bizning missiyamiz</h2>
            <p style={{ color: 'var(--muted)', marginBottom: 12 }}>
              Biz 7 yoshdan 17 yoshgacha bo'lgan bolalarga zamonaviy kasblarni o'rgatamiz. Maqsadimiz — farzandingizni
              texnologiya iste'molchisidan uning yaratuvchisiga aylantirish.
            </p>
            <p style={{ color: 'var(--muted)' }}>
              Hozirda Toshkent bo'ylab 6 ta filialimizda 3000 dan ortiq o'quvchi tahsil olmoqda.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <div className="stats" style={{ marginTop: 0, gridTemplateColumns: 'repeat(2,1fr)' }}>
              {STATS.map((s) => (
                <div className="stat" key={s.label}>
                  <b><CountUp to={s.to} suffix={s.suffix} /></b>
                  <small>{s.label}</small>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <Reveal>
            <div className="title">
              <h2>Bizning o'quvchilar</h2>
              <p>CoddyCamp oilasining a'zolari</p>
            </div>
          </Reveal>
          <div className="team">
            <Reveal>
              <div className="student">
                <img className="student-photo" src={IMG + 'ibrohim.jpg'} alt="Ibrohim" />
                <div className="student-info">
                  <span className="badge">🎓 O'quvchi</span>
                  <h3>Ibrohim</h3>
                  <ul className="facts">
                    <li><b>Yo'nalish</b>Python</li>
                    <li><b>Guruh</b>PY-101</li>
                    <li><b>Daraja</b>3-modul</li>
                    <li><b>Maqsad</b>O'z o'yinini yaratish</li>
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
