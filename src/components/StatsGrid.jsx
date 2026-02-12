import { Droplets, Gauge, Sunrise, Sunset, CloudRain, Wind } from 'lucide-react'
import { formatTime, windDirStr } from '../utils/time'

function StatCard({ icon, label, value, unit }) {
  return (
    <div className="flex items-center gap-3 py-3 px-3">
      <div className="w-6 flex-shrink-0 flex justify-center">{icon}</div>
      <div>
        <p className="text-white/60 text-xs uppercase tracking-wide">{label}</p>
        <p className="text-white text-base font-medium">
          {value ?? '--'}{unit && <span className="text-white/70 text-sm ml-1">{unit}</span>}
        </p>
      </div>
    </div>
  )
}

export default function StatsGrid({ humidity, pressure, sunrise, sunset, rainTotal, windSpeed, windGust, windDir }) {
  return (
    <div className="bg-hero-bottom/80 px-3 py-2">
      <div className="grid grid-cols-3 gap-y-1">
        <div className="border-r border-white/10">
          <StatCard icon={<Droplets size={20} className="text-white/70" strokeWidth={1.5} />} label="Humidity" value={humidity} unit="%" />
        </div>
        <div className="border-r border-white/10">
          <StatCard icon={<Gauge size={20} className="text-white/70" strokeWidth={1.5} />} label="Pressure" value={pressure} unit="hPa" />
        </div>
        <div>
          <StatCard icon={<Sunrise size={20} className="text-white/70" strokeWidth={1.5} />} label="Sunrise" value={formatTime(sunrise)} />
        </div>
        <div className="border-r border-white/10">
          <StatCard icon={<CloudRain size={20} className="text-white/70" strokeWidth={1.5} />} label="24 HR Rain" value={rainTotal != null ? rainTotal.toFixed(1) : null} unit="mm" />
        </div>
        <div className="border-r border-white/10">
          <StatCard icon={<Wind size={20} className="text-white/70" strokeWidth={1.5} />} label={`Wind ${windDirStr(windDir)}`} value={windSpeed} unit="km/h" />
        </div>
        <div>
          <StatCard icon={<Sunset size={20} className="text-white/70" strokeWidth={1.5} />} label="Sunset" value={formatTime(sunset)} />
        </div>
      </div>
    </div>
  )
}
