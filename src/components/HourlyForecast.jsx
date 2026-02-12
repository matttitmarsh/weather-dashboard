import { formatTimeShort } from '../utils/time'
import WeatherIcon from './WeatherIcon'

export default function HourlyForecast({ hourly }) {
  if (!hourly?.length) {
    return (
      <p className="text-white/50 text-center py-8">
        Hourly forecast unavailable (OWM API key may need activation)
      </p>
    )
  }

  return (
    <div className="overflow-x-auto no-scrollbar pb-4">
      <div className="flex gap-0 min-w-max">
        {hourly.map((h, i) => (
          <div
            key={i}
            className="flex flex-col items-center px-4 py-3 min-w-[80px]"
          >
            <span className="text-white/50 text-xs">
              {formatTimeShort(h.time)}
            </span>
            <div className="my-1">
              <WeatherIcon code={h.icon} size={28} className="text-white/60" />
            </div>
            <span className="text-white font-bold text-lg">{h.temp}°</span>
            {h.pop > 0 && (
              <span className="text-blue-300/80 text-xs mt-1">{h.pop}%</span>
            )}
            {h.rain > 0 && (
              <span className="text-blue-300/60 text-xs">{h.rain.toFixed(1)}mm</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
