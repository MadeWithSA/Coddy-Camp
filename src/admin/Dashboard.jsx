import CountUp from '../components/CountUp.jsx'

const CARDS = [
  { icon: '🎓', to: 3124, suffix: '', label: "Jami o'quvchilar" },
  { icon: '👥', to: 214, suffix: '', label: 'Faol guruhlar' },
  { icon: '📚', to: 8, suffix: '', label: 'Kurslar' },
  { icon: '💰', to: 412, suffix: ' mln', label: "Shu oy tushum (so'm)" },
]

const BARS = [
  ['Iyul', 45],
  ['Avg', 60],
  ['Sen', 85],
  ['Okt', 100],
  ['Noy', 70],
  ['Dek', 80],
]

export default function Dashboard() {
  return (
    <>
      <div className="grid">
        {CARDS.map((c, i) => (
          <div className="box rise" style={{ animationDelay: i * 80 + 'ms' }} key={c.label}>
            <span className="ic">{c.icon}</span>
            <div className="n"><CountUp to={c.to} suffix={c.suffix} /></div>
            <div className="l">{c.label}</div>
          </div>
        ))}
      </div>
      <div className="box rise" style={{ animationDelay: '360ms' }}>
        <h3 style={{ marginBottom: 6 }}>Oylik yangi o'quvchilar</h3>
        <p className="l" style={{ color: 'var(--muted)', marginBottom: 10 }}>So'nggi 6 oy</p>
        <div className="bars" style={{ marginBottom: 30 }}>
          {BARS.map(([m, h], i) => (
            <div key={m} style={{ height: h + '%', animationDelay: 450 + i * 90 + 'ms' }} title={m + ': ' + h}>
              <span>{m}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
