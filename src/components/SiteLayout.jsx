import { useEffect, useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { SITE_PAGES } from '../data.js'
import Logo from './Logo.jsx'
import Garland from './Garland.jsx'
import Snow from './Snow.jsx'
import ThemeSwitch from './ThemeSwitch.jsx'
import TrialModal from './TrialModal.jsx'

export const IMG = import.meta.env.BASE_URL + 'img/'

export default function SiteLayout() {
  const [open, setOpen] = useState(false)
  const [trial, setTrial] = useState({ open: false, course: null })
  const [snow, setSnow] = useState(() => localStorage.getItem('cc-snow') !== '0')
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  const toggleSnow = () => {
    const next = !snow
    setSnow(next)
    localStorage.setItem('cc-snow', next ? '1' : '0')
  }

  const openTrial = (course = null) => setTrial({ open: true, course })

  return (
    <>
      <Snow enabled={snow} />

      <header className="nav">
        <div className="container row">
          <Link className="logo" to="/" aria-label="CoddyCamp IT Academy">
            <Logo />
          </Link>
          <nav className={'menu' + (open ? ' open' : '')}>
            {SITE_PAGES.map((p) => (
              <NavLink key={p.to} to={p.to} end className={({ isActive }) => (isActive ? 'active' : '')}>
                {p.label}
              </NavLink>
            ))}
          </nav>
          <div className="actions">
            <button
              className={'theme-btn' + (snow ? ' on' : '')}
              onClick={toggleSnow}
              title={snow ? "Qorni o'chirish" : 'Qorni yoqish'}
              aria-pressed={snow}
            >
              ❄️
            </button>
            <ThemeSwitch />
            <Link className="btn btn-ghost" to="/admin/login">Kirish</Link>
            <button className="btn btn-primary" onClick={() => openTrial()}>Bepul sinov dars</button>
            <button className="theme-btn burger" onClick={() => setOpen(!open)} aria-label="Menyu">
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
        <Garland />
      </header>

      <main key={pathname} className="page">
        <Outlet context={{ openTrial }} />
      </main>

      <footer>
        <div className="container">
          <div className="cols">
            <div>
              <h4>CoddyCamp IT Academy</h4>
              <p>Farzandingizga zamonaviy kasblarni o'rgatamiz! (7-17 yosh) 🎄</p>
            </div>
            <div>
              <h4>Sahifalar</h4>
              {SITE_PAGES.map((p) => (
                <Link key={p.to} to={p.to}>{p.label}</Link>
              ))}
            </div>
            <div>
              <h4>Aloqa</h4>
              <p>📞 +998 (55) 055-07-03</p>
              <p>📍 Sebzor massiv 4B, Toshkent</p>
              <p>📷 @coddycamp_it_akademiya</p>
            </div>
          </div>
          <div className="copy">© 2026 CoddyCamp IT Academy. Barcha huquqlar himoyalangan.</div>
        </div>
      </footer>

      <div className="mobile-cta">
        <button className="btn btn-primary btn-lg btn-pulse" onClick={() => openTrial()}>
          🎁 Bepul sinov darsga yozilish
        </button>
      </div>

      <TrialModal
        open={trial.open}
        course={trial.course}
        onClose={() => setTrial({ open: false, course: null })}
      />
    </>
  )
}
