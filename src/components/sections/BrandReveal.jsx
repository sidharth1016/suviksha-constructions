import PixelSwap from '../common/PixelSwap.jsx'

const WINDOW_ROWS = 7
const WINDOW_COLS = 5

function BuildingArt() {
  const windows = []
  for (let row = 0; row < WINDOW_ROWS; row += 1) {
    for (let col = 0; col < WINDOW_COLS; col += 1) {
      const lit = (row * 3 + col * 7) % 5 < 2
      windows.push(
        <rect
          key={`${row}-${col}`}
          x={232 + col * 30}
          y={92 + row * 26}
          width="16"
          height="14"
          rx="1.5"
          fill={lit ? '#ffffff' : '#374151'}
        />
      )
    }
  }

  return (
    <div className="flex h-full w-full items-end justify-center bg-gradient-to-b from-ink-raised to-ink-soft">
      <svg viewBox="0 0 640 400" className="h-full w-full" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Building">
        {/* Side buildings */}
        <rect x="90" y="190" width="110" height="170" fill="#1f2937" />
        <rect x="440" y="160" width="120" height="200" fill="#1f2937" />
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2].map((col) => (
            <rect key={`l${row}${col}`} x={106 + col * 30} y={210 + row * 28} width="14" height="12" fill="#374151" />
          ))
        )}
        {[0, 1, 2, 3, 4, 5].map((row) =>
          [0, 1, 2].map((col) => (
            <rect key={`r${row}${col}`} x={458 + col * 34} y={180 + row * 28} width="16" height="12" fill="#374151" />
          ))
        )}

        {/* Main tower */}
        <rect x="216" y="70" width="176" height="290" fill="#111827" stroke="#d4d4d8" strokeWidth="3" />
        <rect x="236" y="48" width="136" height="22" fill="#d4d4d8" />
        <line x1="304" y1="48" x2="304" y2="18" stroke="#ffffff" strokeWidth="3" />
        <circle cx="304" cy="16" r="4" fill="#ffffff" />
        {windows}
        <rect x="286" y="310" width="36" height="50" fill="#d4d4d8" />

        {/* Crane */}
        <line x1="420" y1="360" x2="420" y2="40" stroke="#ffffff" strokeWidth="4" />
        <line x1="330" y1="44" x2="600" y2="44" stroke="#ffffff" strokeWidth="4" />
        <line x1="420" y1="20" x2="340" y2="44" stroke="#ffffff" strokeWidth="2" />
        <line x1="420" y1="20" x2="590" y2="44" stroke="#ffffff" strokeWidth="2" />
        <line x1="560" y1="44" x2="560" y2="110" stroke="#9ca3af" strokeWidth="1.5" />
        <rect x="550" y="110" width="20" height="14" fill="#d4d4d8" />

        {/* Ground */}
        <rect x="0" y="360" width="640" height="40" fill="#030712" />
      </svg>
    </div>
  )
}

function BrandName() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-brand px-6 text-center text-ink">
      <span className="text-5xl font-extrabold uppercase tracking-wide sm:text-8xl">Suviksha</span>
      <span className="mt-3 text-xl font-semibold uppercase tracking-[0.4em] sm:text-4xl">Constructions</span>
    </div>
  )
}

function BrandReveal({ active }) {
  return (
    <PixelSwap
      firstContent={<BuildingArt />}
      secondContent={<BrandName />}
      pixelSize={80}
      pixelScale={0.35}
      duration={1400}
      pixelDuration={450}
      pattern="random"
      fade
      trigger="manual"
      active={active}
      aspectRatio="auto"
      style={{ position: 'absolute', inset: 0, height: '100%' }}
    />
  )
}

export default BrandReveal
