import useTheme from '../hooks/useTheme.js'

// Dark / Light toggle (sirpanuvchi tugma)
export default function ThemeSwitch() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button
      type="button"
      className={'switch' + (dark ? ' dark' : '')}
      onClick={toggle}
      aria-label="Dark / Light rejim"
      aria-pressed={dark}
      title={dark ? 'Yorug\' rejim' : 'Tungi rejim'}
    >
      <span className="knob">{dark ? '🌙' : '☀️'}</span>
    </button>
  )
}
