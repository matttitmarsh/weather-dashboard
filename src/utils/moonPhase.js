// Calculate moon phase from date using Conway's method
// Returns 0-29 (days into lunar cycle)
// 0 = new moon, ~7 = first quarter, ~15 = full, ~22 = last quarter
export function getMoonPhaseDay(date = new Date()) {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()

  let c = 0
  let y = year

  if (month <= 2) {
    y -= 1
  }

  c = Math.floor(y / 100)
  y -= 100 * c

  const jd = (
    (146097 * c) / 4 +
    (1461 * y) / 4 +
    (153 * ((month + (month > 2 ? -3 : 9)) + 1) + 2) / 5 +
    day +
    1721119
  )

  const phase = ((jd - 2451550.1) / 29.530588853) % 1
  return Math.round(phase * 29.530588853) % 30
}

// Get phase name and emoji
export function getMoonPhase(date = new Date()) {
  const day = getMoonPhaseDay(date)

  if (day === 0) return { name: 'New Moon', icon: '🌑' }
  if (day < 7) return { name: 'Waxing Crescent', icon: '🌒' }
  if (day === 7) return { name: 'First Quarter', icon: '🌓' }
  if (day < 15) return { name: 'Waxing Gibbous', icon: '🌔' }
  if (day === 15) return { name: 'Full Moon', icon: '🌕' }
  if (day < 22) return { name: 'Waning Gibbous', icon: '🌖' }
  if (day === 22) return { name: 'Last Quarter', icon: '🌗' }
  return { name: 'Waning Crescent', icon: '🌘' }
}
