import { Link, useOutletContext } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import Reveal from '../components/Reveal.jsx'
import CountUp from '../components/CountUp.jsx'
import { COURSES } from '../data.js'

const FEATURES = [
  { icon: '👨‍🏫', title: 'Tajribali ustozlar', text: "Har bir ustoz bolalar bilan ishlash bo'yicha maxsus tayyorgarlikdan o'tgan." },
  { icon: '🛠️', title: 'Amaliy loyihalar', text: "Har bir darsda real loyiha — o'yin, sayt yoki ilova yaratiladi." },
  { icon: '🪙', title: 'Coin tizimi', text: "Faollik uchun coinlar yig'ing va Coinshop'dan sovg'alar oling." },
  { icon: '🏆', title: 'Hackathon', text: "Muntazam musobaqalar va hackathonlarda bilimingizni sinang." },
]

const STATS = [
  { to: 3000, suffix: '+', label: "O'quvchilar" },
  { to: 6, suffix: ' ta', label: 'Filial' },
  { to: 8, suffix: '+', label: "Yo'nalish" },
  { to: 87, suffix: 'K+', label: 'Instagram obunachi' },
]

const STEPS = [
  { title: 'Bepul sinov dars', text: "Ariza qoldiring va farzandingiz bilan sinov darsga keling — mutlaqo bepul." },
  { title: "Yo'nalishni tanlang", text: "Yosh va qiziqishga qarab mos kurs va guruhni birga tanlaymiz." },
  { title: 'Yarating va rivojlaning', text: "Birinchi real loyihalar, hackathonlar va coinlar — o'sish shu yerdan boshlanadi." },
]

const MARQUEE = ['🐍 Python', '🎮 Roblox', '🌐 Web', '📱 Mobil ilovalar', '🎨 Dizayn', '🤖 Robototexnika', "🧠 Sun'iy intellekt", '🎬 Video montaj']

export default function Home() {
  const { openTrial } = useOutletContext()

  return (
    <>
      <section className="hero">
        <div className="container grid">
          <div>
            <span className="badge">🎄 Yangi yil aksiyasi: -20% chegirma</span>
            <h1>Farzandingizga <span>zamonaviy kasblarni</span> o'rgatamiz!</h1>
            <p className="lead">
              CoddyCamp IT Academy — dasturlash, dizayn, robototexnika va sun'iy intellekt bo'yicha amaliy darslar.
              Bepul sinov darsga yoziling!
            </p>
            <div className="hero-cta">
              <button className="btn btn-primary btn-lg btn-pulse" onClick={() => openTrial()}>
                🎁 Bepul sinov darsga yozilish
              </button>
              <Link className="btn btn-ghost btn-lg" to="/courses">Kurslarni ko'rish</Link>
            </div>
            <div className="trust">
              <div><b>7–17</b>yosh oralig'i</div>
              <div><b>6 ta</b>filial</div>
              <div><b>3000+</b>o'quvchi</div>
            </div>
          </div>

          <div className="hero-art">
            <div className="code-win">
              <div className="code-bar"><i /><i /><i /></div>
              <div className="code-body">
                <span className="l" style={{ '--i': 0 }}><span className="c"># Birinchi dasturim</span></span>
                <span className="l" style={{ '--i': 1 }}>ism = <span className="s">"CoddyCamp"</span></span>
                <span className="l" style={{ '--i': 2 }}><span className="k">print</span>(<span className="s">"Salom, "</span> + ism)</span>
                <span className="l" style={{ '--i': 3 }}><span className="k">while</span> <span className="k">True</span>:</span>
                <span className="l" style={{ '--i': 4 }}>&nbsp;&nbsp;o_rgan() ; yarat()</span>
                <span className="l" style={{ '--i': 5 }}>&gt; <span className="caret" /></span>
              </div>
            </div>
            <div className="chip" style={{ top: 0, right: 6, animationDelay: '-1s' }}>🚀 Python</div>
            <div className="chip" style={{ bottom: 70, left: -6, animationDelay: '-2.5s' }}>🎮 Roblox</div>
            <div className="chip" style={{ bottom: 0, right: 30, animationDelay: '-4s' }}>🤖 Robotlar</div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <b><CountUp to={s.to} suffix={s.suffix} /></b>
              <small>{s.label}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>

      <section>
        <div className="container">
          <Reveal>
            <div className="title">
              <h2>Nega aynan CoddyCamp?</h2>
              <p>Bolalar uchun qiziqarli, zamonaviy va natijaga yo'naltirilgan ta'lim.</p>
            </div>
          </Reveal>
          <div className="cards">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={i * 100}>
                <div className="card">
                  <div className="ico">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="container">
          <Reveal>
            <div className="title"><h2>Mashhur kurslar</h2></div>
          </Reveal>
          <div className="cards">
            {COURSES.slice(0, 4).map((c, i) => (
              <CourseCard key={c.name} course={c} delay={i * 100} onJoin={openTrial} />
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 34 }}>
            <Link className="btn btn-primary" to="/courses">Barcha kurslar →</Link>
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <Reveal>
            <div className="title">
              <h2>Qanday boshlanadi?</h2>
              <p>Uch oddiy qadam — va farzandingiz IT dunyosida.</p>
            </div>
          </Reveal>
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 120}>
                <div className="step">
                  <div className="num">{i + 1}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <div className="cta">
              <span className="flake" style={{ left: '6%', top: '14%' }}>❄️</span>
              <span className="flake" style={{ right: '8%', top: '20%', animationDelay: '-2s' }}>🎁</span>
              <span className="flake" style={{ left: '14%', bottom: '10%', animationDelay: '-4s' }}>⭐</span>
              <span className="flake" style={{ right: '16%', bottom: '8%', animationDelay: '-1s' }}>🎄</span>
              <h2>Yangi yil — yangi kasb! 🎅</h2>
              <p>Shu oy yozilganlarga barcha kurslarga -20% chegirma va sovg'a coinlar beramiz.</p>
              <button className="btn btn-primary btn-lg" onClick={() => openTrial()}>Chegirmani olish</button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
