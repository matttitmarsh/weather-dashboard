const API_KEY = import.meta.env.VITE_OWM_API_KEY
const LAT = import.meta.env.VITE_STATION_LAT
const LON = import.meta.env.VITE_STATION_LON
const BASE = 'https://api.openweathermap.org/data/2.5'

export async function fetchCurrentWeather() {
  const url = `${BASE}/weather?lat=${LAT}&lon=${LON}&units=metric&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`OWM current: ${res.status}`)
  const data = await res.json()

  return {
    condition: data.weather?.[0]?.main,
    description: data.weather?.[0]?.description,
    icon: data.weather?.[0]?.icon,
    pressure: data.main?.pressure,
    sunrise: data.sys?.sunrise,
    sunset: data.sys?.sunset,
    clouds: data.clouds?.all,
    visibility: data.visibility,
  }
}

export async function fetchForecast() {
  const url = `${BASE}/forecast?lat=${LAT}&lon=${LON}&units=metric&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`OWM forecast: ${res.status}`)
  const data = await res.json()

  // Group 3-hour entries into daily forecasts
  const dailyMap = new Map()
  for (const item of data.list) {
    const date = item.dt_txt.split(' ')[0]
    if (!dailyMap.has(date)) {
      dailyMap.set(date, {
        date,
        tempHigh: -Infinity,
        tempLow: Infinity,
        icon: item.weather?.[0]?.icon,
        description: item.weather?.[0]?.description,
        rain: 0,
        pop: 0,
        windMax: 0,
        gustMax: 0,
      })
    }
    const day = dailyMap.get(date)
    day.tempHigh = Math.max(day.tempHigh, item.main.temp_max)
    day.tempLow = Math.min(day.tempLow, item.main.temp_min)
    day.rain += item.rain?.['3h'] ?? 0
    day.pop = Math.max(day.pop, item.pop ?? 0)
    day.windMax = Math.max(day.windMax, item.wind?.speed ?? 0)
    day.gustMax = Math.max(day.gustMax, item.wind?.gust ?? 0)
    // Use midday icon if available
    if (item.dt_txt.includes('12:00')) {
      day.icon = item.weather?.[0]?.icon
      day.description = item.weather?.[0]?.description
    }
  }

  // Hourly (3-hour intervals, next 24 entries = 3 days)
  const hourly = data.list.slice(0, 16).map(item => ({
    time: item.dt,
    temp: Math.round(item.main.temp),
    icon: item.weather?.[0]?.icon,
    pop: Math.round((item.pop ?? 0) * 100),
    rain: item.rain?.['3h'] ?? 0,
    description: item.weather?.[0]?.description,
  }))

  return {
    daily: Array.from(dailyMap.values()).slice(0, 7),
    hourly,
  }
}
