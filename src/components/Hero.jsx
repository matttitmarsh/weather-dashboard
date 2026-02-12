import { getWeatherImage } from '../utils/weatherImage'

function isNightTime(sunrise, sunset) {
  if (!sunrise || !sunset) return false
  const now = Math.floor(Date.now() / 1000)
  return now < sunrise || now > sunset
}

export default function Hero({ temp, feelsLike, tempHigh, tempLow, stationName, location, weatherIcon, sunrise, sunset }) {
  const bgImage = getWeatherImage(weatherIcon)
  const night = isNightTime(sunrise, sunset)

  return (
    <div className="relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      {/* Night tint overlay */}
      {night && (
        <div className="absolute inset-0 bg-indigo-950/60 mix-blend-multiply" />
      )}
      {/* Dark overlay for text readability + bottom fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-hero-bottom" />

      {/* Content */}
      <div className="relative px-6 py-8">
        <div className="mb-1">
          <h1 className="text-2xl font-bold text-white drop-shadow-md">{stationName}</h1>
          <p className="text-white/80 text-sm drop-shadow-sm">{location}</p>
        </div>

        <div className="flex items-start justify-between mt-4">
          <div>
            <div className="text-7xl font-extralight text-white tracking-tight drop-shadow-lg">
              {temp != null ? Math.round(temp) : '--'}
              <span className="text-3xl align-top ml-1">°C</span>
            </div>
            {feelsLike != null && (
              <p className="text-white/80 text-lg mt-1 drop-shadow-sm">
                Feels Like {feelsLike}°C
              </p>
            )}
          </div>

          <div className="text-right mt-2">
            <p className="text-white/80 text-sm font-medium mb-1 drop-shadow-sm">Today Hi/Lo Temp</p>
            {tempHigh != null && (
              <p className="text-white text-sm drop-shadow-sm">
                Hi: <strong>{tempHigh}°C</strong>
              </p>
            )}
            {tempLow != null && (
              <p className="text-white text-sm drop-shadow-sm">
                Lo: <strong>{tempLow}°C</strong>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
