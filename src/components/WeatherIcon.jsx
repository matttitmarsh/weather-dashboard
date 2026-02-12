import {
  Sun, Moon, CloudSun, CloudMoon, Cloud, Cloudy,
  CloudDrizzle, CloudRain, CloudLightning, Snowflake, CloudFog
} from 'lucide-react'

// Map OWM icon codes to Lucide components
// https://openweathermap.org/weather-conditions
const iconMap = {
  '01d': Sun,         // clear sky day
  '01n': Moon,        // clear sky night
  '02d': CloudSun,    // few clouds day
  '02n': CloudMoon,   // few clouds night
  '03d': Cloud,       // scattered clouds
  '03n': Cloud,
  '04d': Cloudy,      // broken/overcast clouds
  '04n': Cloudy,
  '09d': CloudDrizzle,// shower rain
  '09n': CloudDrizzle,
  '10d': CloudRain,   // rain
  '10n': CloudRain,
  '11d': CloudLightning, // thunderstorm
  '11n': CloudLightning,
  '13d': Snowflake,   // snow
  '13n': Snowflake,
  '50d': CloudFog,    // mist/fog
  '50n': CloudFog,
}

export default function WeatherIcon({ code, size = 24, className = 'text-white/70' }) {
  const Icon = iconMap[code] || Cloud
  return <Icon size={size} strokeWidth={1.5} className={className} />
}
