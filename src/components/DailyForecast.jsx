import { formatDay, formatDate } from '../utils/time'
import WeatherIcon from './WeatherIcon'

export default function DailyForecast({ owmDaily, wuDaily }) {
  const days = owmDaily?.length > 0 ? owmDaily : wuDaily

  if (!days?.length) {
    return <p className="text-white/50 text-center py-8">No forecast data available</p>
  }

  return (
    <div className="overflow-x-auto no-scrollbar">
      <table className="w-full min-w-[500px]">
        <thead>
          <tr className="text-white/50 text-xs uppercase">
            <th className="py-3 px-4 text-left font-medium"></th>
            {days.map((d, i) => (
              <th key={i} className="py-3 px-3 text-center font-medium">
                <div className="font-bold text-white text-sm">{formatDay(d.date)}</div>
                <div className="text-white/40">{formatDate(d.date)}</div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-white/5">
            <td className="py-3 px-4 text-white/50 text-sm">High Temp</td>
            {days.map((d, i) => (
              <td key={i} className="py-3 px-3 text-center text-white font-bold text-lg">
                {d.tempHigh != null ? `${Math.round(d.tempHigh)}°` : '--'}
              </td>
            ))}
          </tr>
          <tr className="border-t border-white/5">
            <td className="py-3 px-4 text-white/50 text-sm">Low Temp</td>
            {days.map((d, i) => (
              <td key={i} className="py-3 px-3 text-center text-white/70 text-lg">
                {d.tempLow != null ? `${Math.round(d.tempLow)}°` : '--'}
              </td>
            ))}
          </tr>
          {owmDaily?.length > 0 && (
            <tr className="border-t border-white/5">
              <td className="py-3 px-4 text-white/50 text-sm">Conditions</td>
              {days.map((d, i) => (
                <td key={i} className="py-3 px-3 text-center">
                  <div className="flex justify-center">
                    {d.icon ? (
                      <WeatherIcon code={d.icon} size={28} className="text-white/60" />
                    ) : '--'}
                  </div>
                </td>
              ))}
            </tr>
          )}
          {owmDaily?.length > 0 && (
            <tr className="border-t border-white/5">
              <td className="py-3 px-4 text-white/50 text-sm">Rain %</td>
              {days.map((d, i) => (
                <td key={i} className="py-3 px-3 text-center text-blue-300/80">
                  {d.pop != null ? `${Math.round(d.pop * 100)}%` : '--'}
                </td>
              ))}
            </tr>
          )}
          <tr className="border-t border-white/5">
            <td className="py-3 px-4 text-white/50 text-sm">Rain</td>
            {days.map((d, i) => (
              <td key={i} className="py-3 px-3 text-center text-white/70">
                {(d.rain ?? d.rainTotal) != null
                  ? `${(d.rain ?? d.rainTotal).toFixed(1)} mm`
                  : '0.0 mm'}
              </td>
            ))}
          </tr>
          {owmDaily?.length > 0 && (
            <tr className="border-t border-white/5">
              <td className="py-3 px-4 text-white/50 text-sm">Wind</td>
              {days.map((d, i) => (
                <td key={i} className="py-3 px-3 text-center text-white/70 text-sm">
                  {d.windMax != null ? `${Math.round(d.windMax * 3.6)} km/h` : '--'}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
