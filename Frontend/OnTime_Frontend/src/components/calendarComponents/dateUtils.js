
// Finder mandagen i den uge, som datoen tilhører
export function getMonday(date) {
  const monday = new Date(date)
  const daysSinceMonday = (monday.getDay() + 6) % 7

  monday.setDate(monday.getDate() - daysSinceMonday)

  return monday
}

// Kontrollerer om to datoer er samme dag
export function isSameDay(a, b) {
  return a.toDateString() === b.toDateString()
}

// Formaterer datoer til læsbare datoer
export function fmt(date, options) {
  return date.toLocaleDateString('en-GB', options)
}

// Beregner ugenummer efter ISO-standarden
export function getWeekNumber(date) {
  const d = new Date(date)

  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7))

  const week1 = new Date(d.getFullYear(), 0, 4)

  return 1 + Math.round(
      ((d - week1) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7
  )
}
