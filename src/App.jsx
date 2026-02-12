import { useState, useEffect, useCallback } from 'react'
import { fetchCurrentObservations, fetchDailySummary } from './api/wunderground'
import { fetchCurrentWeather, fetchForecast } from './api/openweathermap'
import { calcFeelsLike } from './utils/feelsLike'
import Header from './components/Header'
import Hero from './components/Hero'
import CurrentConditions from './components/CurrentConditions'
import StatsGrid from './components/StatsGrid'
import Forecast from './components/Forecast'

const REFRESH_INTERVAL = 5 * 60 * 1000 // 5 minutes

export default function App() {
  const [current, setCurrent] = useState(null)
  const [daily, setDaily] = useState([])
  const [owmCurrent, setOwmCurrent] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastFetch, setLastFetch] = useState(null)

  const fetchData = useCallback(async () => {
    try {
      // Fetch WU data (primary - always works)
      const [wuCurrent, wuDaily] = await Promise.all([
        fetchCurrentObservations(),
        fetchDailySummary(),
      ])
      setCurrent(wuCurrent)
      setDaily(wuDaily)

      // Fetch OWM data (secondary - may fail if key not active)
      try {
        const [owm, fc] = await Promise.all([
          fetchCurrentWeather(),
          fetchForecast(),
        ])
        setOwmCurrent(owm)
        setForecast(fc)
      } catch (owmErr) {
        console.warn('OWM API unavailable:', owmErr.message)
      }

      setError(null)
      setLastFetch(new Date())
    } catch (err) {
      setError(err.message)
      console.error('Fetch error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, REFRESH_INTERVAL)
    return () => clearInterval(interval)
  }, [fetchData])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-white/60 text-lg">Loading weather data...</div>
      </div>
    )
  }

  const todaySummary = daily[daily.length - 1]
  const feelsLike = current
    ? (current.feelsLike ?? calcFeelsLike(current.temp, current.humidity, current.windSpeed))
    : null

  return (
    <div className="min-h-screen bg-bg max-w-lg mx-auto">
      <Header
        lastUpdated={current?.obsTime}
        lastFetch={lastFetch}
        error={error}
      />
      <Hero
        temp={current?.temp}
        feelsLike={feelsLike}
        tempHigh={todaySummary?.tempHigh}
        tempLow={todaySummary?.tempLow}
        stationName={import.meta.env.VITE_STATION_NAME}
        location={import.meta.env.VITE_STATION_LOCATION}
        weatherIcon={owmCurrent?.icon}
        sunrise={owmCurrent?.sunrise}
        sunset={owmCurrent?.sunset}
      />
      <CurrentConditions
        condition={owmCurrent?.condition}
        description={owmCurrent?.description}
        icon={owmCurrent?.icon}
      />
      <StatsGrid
        humidity={current?.humidity}
        pressure={owmCurrent?.pressure}
        sunrise={owmCurrent?.sunrise}
        sunset={owmCurrent?.sunset}
        rainTotal={current?.rainTotal}
        windSpeed={current?.windSpeed}
        windGust={current?.windGust}
        windDir={current?.windDir}
      />
      <Forecast forecast={forecast} daily={daily} />
    </div>
  )
}
