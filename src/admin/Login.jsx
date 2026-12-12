import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import ThemeSwitch from '../components/ThemeSwitch.jsx'

export default function Login() {
  const navigate = useNavigate()
  const [user, setUser] = useState('')
  const [pass, setPass] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (user === 'salom' && pass === '0000') {
      sessionStorage.setItem('cc-auth', '1')
      navigate('/admin')
    } else {
      setError("Login yoki parol noto'g'ri")
    }
  }

  return (
    <div className="admin">
      <div className="login-wrap">
        <form className="login" onSubmit={submit}>
          <div className="login-logo"><Logo /></div>
          <h2>Admin panelga kirish</h2>
          <p>Login va parolni kiriting</p>
          <input placeholder="Login" autoComplete="username" value={user} onChange={(e) => setUser(e.target.value)} required />
          <input type="password" placeholder="Parol" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} required />
          <div className="err" key={error}>{error}</div>
          <button className="btn" type="submit">Kirish</button>
          <div className="login-foot">
            <Link to="/" style={{ color: 'var(--primary)' }}>← Saytga qaytish</Link>
            <ThemeSwitch />
          </div>
        </form>
      </div>
    </div>
  )
}
