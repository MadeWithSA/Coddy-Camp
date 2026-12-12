// SVG logotip: fon yo'q, rangi tema bilan o'zgaradi (--logo o'zgaruvchisi)
export default function Logo() {
  return (
    <svg viewBox="0 0 200 44" overflow="visible" role="img" aria-label="CoddyCamp IT Academy" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 5 6 20l15 15 6-6-9-9 9-9z" fill="#ff5a1f" />
      <path d="M23 21l9 9-9 9 6 6 15-15-15-15z" fill="#ff8a3d" transform="translate(0 -3) scale(.92) translate(2 2)" />
      <text className="t-main" x="54" y="26" fontSize="22" fontWeight="800" fontFamily="'Segoe UI',system-ui,sans-serif">
        CoddyCamp
      </text>
      <text className="t-sub" x="55" y="40" fontSize="11" fontWeight="600" fontFamily="'Segoe UI',system-ui,sans-serif">
        IT Academy
      </text>
    </svg>
  )
}
