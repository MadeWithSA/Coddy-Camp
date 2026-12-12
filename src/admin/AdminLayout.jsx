import { useEffect, useState } from 'react'
import { NavLink, Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { ADMIN_PAGES } from '../data.js'
import Logo from '../components/Logo.jsx'
import ThemeSwitch from '../components/ThemeSwitch.jsx'

export default function AdminLayout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    setOpen(false)
    window.scrollTo(0, 0)
  }, [pathname])

  // Login qilinmagan bo'lsa — login sahifasiga
  if (sessionStorage.getItem('cc-auth') !== '1') {
    return <Navigate to="/admin/login" replace />
  }

  const current = ADMIN_PAGES.find((p) => (p.end ? pathname === p.to : pathname.startsWith(p.to)))

  const logout = (e) => {
    e.preventDefault()
    sessionStorage.removeItem('cc-auth')
    navigate('/admin/login')
  }

  return (
    <div className="admin">
      <div className="layout">
        <div className={'scrim' + (open ? ' show' : '')} onClick={() => setOpen(false)} />

        <aside className={'sidebar' + (open ? ' open' : '')}>
          <Link className="brand" to="/admin" aria-label="CoddyCamp">
            <Logo />
          </Link>
          <small>Sahifalar</small>
          {ADMIN_PAGES.map((p) => (
            <NavLink key={p.to} to={p.to} end={p.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>{p.icon}</span>
              {p.label}
            </NavLink>
          ))}
          <div className="bottom">
            <Link to="/"><span>🌐</span>Saytni ko'rish</Link>
            <a href="#logout" onClick={logout}><span>🚪</span>Chiqish</a>
          </div>
        </aside>

        <div className="main">
          <div className="top">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <button className="icon-btn menu-toggle" onClick={() => setOpen(!open)} aria-label="Menyu">☰</button>
              <h1>{current ? current.label : 'Admin'}</h1>
            </div>
            <div className="right">
              <ThemeSwitch />
              <div className="avatar">S</div>
            </div>
          </div>
          <div className="content" key={pathname}>
            <Outlet />
          </div>
        </div>

        <nav className="bottom-nav">
          {ADMIN_PAGES.map((p) => (
            <NavLink key={p.to} to={p.to} end={p.end} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>{p.icon}</span>
              {p.short}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
