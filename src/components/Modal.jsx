import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// Umumiy modal oyna: Esc yoki fon bosilsa yopiladi
export default function Modal({ open, onClose, title, subtitle, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  if (!open) return null

  // Portal: modal <body> ichiga chiqariladi, shunda admin panelning sticky header/sidebar uni yopib qo'ymaydi
  return createPortal(
    <div className="modal-back" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <button className="modal-x" onClick={onClose} aria-label="Yopish">✕</button>
        {title && <h3 className="modal-title">{title}</h3>}
        {subtitle && <p className="modal-sub">{subtitle}</p>}
        {children}
      </div>
    </div>,
    document.body
  )
}
