import { useState } from 'react'
import DailyForecast from './DailyForecast'
import HourlyForecast from './HourlyForecast'

export default function Forecast({ forecast, daily }) {
  const [tab, setTab] = useState('daily')

  const hasForecast = forecast?.daily?.length > 0 || daily?.length > 0
  if (!hasForecast) return null

  return (
    <div className="bg-card-light mt-1">
      <h2 className="text-center text-xl font-bold text-white py-4">Forecast</h2>

      <div className="flex border-b border-white/10">
        <button
          onClick={() => setTab('daily')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            tab === 'daily'
              ? 'text-white border-b-2 border-white'
              : 'text-white/50 hover:text-white/70'
          }`}
        >
          7-day
        </button>
        <button
          onClick={() => setTab('hourly')}
          className={`flex-1 py-3 text-center text-sm font-medium transition-colors ${
            tab === 'hourly'
              ? 'text-white border-b-2 border-white'
              : 'text-white/50 hover:text-white/70'
          }`}
        >
          Hourly
        </button>
      </div>

      {tab === 'daily' ? (
        <DailyForecast owmDaily={forecast?.daily} wuDaily={daily} />
      ) : (
        <HourlyForecast hourly={forecast?.hourly} />
      )}
    </div>
  )
}
