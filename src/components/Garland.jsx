// Yangi yil girlyandasi: sim (SVG) va yonib-o'chuvchi lampochkalar
const COLORS = ['#ff3b3b', '#ffd23f', '#3bd16f', '#3b9bff', '#ff5ad9']
const ARCS = 8
const PER = 3

const curveY = (x) => {
  const t = ((x / 100) * ARCS) % 1
  return 4 + 14 * Math.sin(t * Math.PI)
}

const points = Array.from({ length: 401 }, (_, i) => {
  const x = i / 4
  return `${x},${curveY(x).toFixed(2)}`
}).join(' ')

const bulbs = []
for (let a = 0; a < ARCS; a++) {
  for (let j = 1; j <= PER; j++) {
    const x = ((a + j / (PER + 1)) / ARCS) * 100
    bulbs.push({ x, y: curveY(x), color: COLORS[bulbs.length % COLORS.length], delay: (bulbs.length % 7) * 0.35 })
  }
}

export default function Garland() {
  return (
    <div className="garland" aria-hidden="true">
      <svg viewBox="0 0 100 24" preserveAspectRatio="none">
        <polyline points={points} />
      </svg>
      {bulbs.map((b, i) => (
        <span
          key={i}
          className="bulb"
          style={{ left: b.x + '%', top: b.y + 'px', '--c': b.color, animationDelay: b.delay + 's' }}
        />
      ))}
    </div>
  )
}
