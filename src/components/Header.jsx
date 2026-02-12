import { formatLastUpdated } from '../utils/time'
import { getMoonPhase } from '../utils/moonPhase'
import MoonPhaseIcon from './MoonPhaseIcon'

export default function Header({ lastUpdated, lastFetch, error }) {
  const moon = getMoonPhase()

  return (
    <div className="flex items-center justify-between py-3 px-4 bg-black/20">
      <div className="flex items-center gap-1.5 text-white/50 text-xs">
        <MoonPhaseIcon size={14} className="opacity-70" />
        <span>{moon.name}</span>
      </div>
      {error ? (
        <span className="text-red-400 text-sm">Connection error</span>
      ) : (
        <span className="text-white/70 text-sm">
          Last Updated: <strong className="text-white/90">{formatLastUpdated(lastUpdated)}</strong>
        </span>
      )}
    </div>
  )
}
