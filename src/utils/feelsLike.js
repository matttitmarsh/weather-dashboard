/**
 * Calculate feels-like temperature from station data.
 * Uses heat index when hot (>27°C), wind chill when cold (<10°C).
 */
export function calcFeelsLike(tempC, humidity, windKmh) {
  if (tempC == null) return null

  // Heat index (Rothfusz regression) for hot weather
  if (tempC > 27 && humidity != null) {
    const T = tempC * 9 / 5 + 32 // Convert to F for formula
    const R = humidity
    let HI = -42.379 + 2.04901523 * T + 10.14333127 * R
      - 0.22475541 * T * R - 0.00683783 * T * T
      - 0.05481717 * R * R + 0.00122874 * T * T * R
      + 0.00085282 * T * R * R - 0.00000199 * T * T * R * R
    return Math.round((HI - 32) * 5 / 9) // Back to C
  }

  // Wind chill for cold weather
  if (tempC < 10 && windKmh != null && windKmh > 4.8) {
    const WC = 13.12 + 0.6215 * tempC
      - 11.37 * Math.pow(windKmh, 0.16)
      + 0.3965 * tempC * Math.pow(windKmh, 0.16)
    return Math.round(WC)
  }

  return Math.round(tempC)
}
