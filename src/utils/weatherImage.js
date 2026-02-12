import sunny from '../assets/weather/sunny.webp'
import brokenClouds from '../assets/weather/broken-clouds.webp'
import overcast from '../assets/weather/overcast.webp'
import lightRain from '../assets/weather/light-rain.webp'
import heavyRain from '../assets/weather/heavy-rain.webp'

const images = { sunny, 'broken-clouds': brokenClouds, overcast, 'light-rain': lightRain, 'heavy-rain': heavyRain }

// Map OWM icon codes to background images
const imageMap = {
  '01d': 'sunny',           // clear sky day
  '01n': 'overcast',        // clear night - muted bg
  '02d': 'sunny',           // few clouds day
  '02n': 'broken-clouds',   // few clouds night
  '03d': 'broken-clouds',   // scattered clouds
  '03n': 'broken-clouds',
  '04d': 'broken-clouds',   // broken clouds
  '04n': 'broken-clouds',
  '09d': 'light-rain',      // drizzle
  '09n': 'light-rain',
  '10d': 'light-rain',      // rain
  '10n': 'light-rain',
  '11d': 'heavy-rain',      // thunderstorm
  '11n': 'heavy-rain',
  '13d': 'overcast',        // snow
  '13n': 'overcast',
  '50d': 'overcast',        // mist/fog
  '50n': 'overcast',
}

export function getWeatherImage(iconCode) {
  const name = imageMap[iconCode] || 'broken-clouds'
  return images[name]
}
