const API_KEY = import.meta.env.VITE_WU_API_KEY
const STATION_ID = import.meta.env.VITE_WU_STATION_ID
const BASE = 'https://api.weather.com/v2/pws'

export async function fetchCurrentObservations() {
  const url = `${BASE}/observations/current?stationId=${STATION_ID}&format=json&units=m&apiKey=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`WU current: ${res.status}`)
  const data = await res.json()
  const obs = data.observations?.[0]
  if (!obs) throw new Error('No observations')

  return {
    temp: obs.metric.temp,
    feelsLike: obs.metric.heatIndex ?? obs.metric.windChill ?? null,
    humidity: obs.humidity,
    windSpeed: obs.metric.windSpeed,
    windGust: obs.metric.windGust,
    windDir: obs.winddir,
    rainRate: obs.metric.precipRate,
    rainTotal: obs.metric.precipTotal,
    dewpoint: obs.metric.dewpt,
    pressure: obs.metric.pressure,
    elevation: obs.metric.elev,
    obsTime: obs.obsTimeLocal,
    epoch: obs.epoch,
    neighborhood: obs.neighborhood,
    lat: obs.lat,
    lon: obs.lon,
  }
}

export async function fetchDailySummary() {
  const url = `${BASE}/dailysummary/7day?stationId=${STATION_ID}&format=json&units=m&apiKey=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) throw new Error(`WU daily: ${res.status}`)
  const data = await res.json()
  const summaries = data.summaries ?? []

  return summaries.map(s => ({
    date: s.obsTimeLocal?.split(' ')[0],
    tempHigh: s.metric.tempHigh,
    tempLow: s.metric.tempLow,
    tempAvg: s.metric.tempAvg,
    humidityHigh: s.humidityHigh,
    humidityLow: s.humidityLow,
    windspeedHigh: s.metric.windspeedHigh,
    windgustHigh: s.metric.windgustHigh,
    windDirAvg: s.winddirAvg,
    heatIndexHigh: s.metric.heatindexHigh,
    windChillLow: s.metric.windchillLow,
    rainTotal: s.metric.precipTotal,
  }))
}
