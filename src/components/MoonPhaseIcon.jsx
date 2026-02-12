import { getMoonPhaseDay } from '../utils/moonPhase'

// Renders a small SVG moon showing the current illumination phase
export default function MoonPhaseIcon({ size = 16, className = '' }) {
  const day = getMoonPhaseDay()
  // Normalize to 0-1 through the cycle
  const cycle = day / 29.53

  // Calculate the inner ellipse rx to show shadow
  // 0 = new (all dark), 0.5 = full (all lit), 1 = new again
  const illumination = cycle <= 0.5 ? cycle * 2 : (1 - cycle) * 2
  const r = size / 2 - 1
  const cx = size / 2
  const cy = size / 2

  // Shadow ellipse x-radius: full radius when new/full, 0 at quarters
  const shadowRx = Math.abs(1 - illumination * 2) * r
  // Which side is lit depends on waxing (0-0.5) vs waning (0.5-1)
  const waxing = cycle <= 0.5

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className={className}>
      {/* Lit side */}
      <circle cx={cx} cy={cy} r={r} fill="#CBD5E1" />
      {/* Shadow side */}
      <path
        d={`M ${cx},${cy - r} A ${r},${r} 0 0 ${waxing ? 0 : 1} ${cx},${cy + r} A ${shadowRx},${r} 0 0 ${illumination < 0.5 ? (waxing ? 1 : 0) : (waxing ? 0 : 1)} ${cx},${cy - r}`}
        fill="#1E293B"
      />
    </svg>
  )
}
