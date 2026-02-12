const TIMEZONE = 'Australia/Brisbane'

export function formatTime(epoch) {
  if (!epoch) return '--'
  const d = new Date(epoch * 1000)
  return d.toLocaleTimeString('en-AU', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: TIMEZONE,
  })
}

export function formatTimeShort(epoch) {
  if (!epoch) return '--'
  const d = new Date(epoch * 1000)
  return d.toLocaleTimeString('en-AU', {
    hour: 'numeric',
    hour12: true,
    timeZone: TIMEZONE,
  })
}

export function formatDay(dateStr) {
  if (!dateStr) return '--'
  const d = new Date(dateStr + 'T12:00:00')
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow'

  return d.toLocaleDateString('en-AU', { weekday: 'short', timeZone: TIMEZONE })
}

export function formatDate(dateStr) {
  if (!dateStr) return '--'
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('en-AU', {
    month: '2-digit',
    day: '2-digit',
    timeZone: TIMEZONE,
  })
}

export function formatLastUpdated(timeStr) {
  if (!timeStr) return '--'
  // WU returns "2026-02-12 22:30:30" format
  const parts = timeStr.split(' ')
  if (parts.length < 2) return timeStr
  const timeParts = parts[1].split(':')
  let hour = parseInt(timeParts[0])
  const min = timeParts[1]
  const ampm = hour >= 12 ? 'pm' : 'am'
  if (hour > 12) hour -= 12
  if (hour === 0) hour = 12
  return `${hour}:${min} ${ampm}`
}

export function windDirStr(deg) {
  if (deg == null) return '--'
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  return dirs[Math.round(deg / 22.5) % 16]
}
