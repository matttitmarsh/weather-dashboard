import WeatherIcon from './WeatherIcon'

export default function CurrentConditions({ condition, description, icon }) {
  if (!condition) return null

  const capitalize = s => s ? s.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ') : ''

  return (
    <div className="flex items-center gap-3 px-6 py-4 bg-hero-bottom">
      <WeatherIcon code={icon} size={36} className="text-white/70" />
      <p className="text-white text-lg">
        <span className="text-white/70">Today: </span>
        <strong>{capitalize(description) || condition}</strong>
      </p>
    </div>
  )
}
