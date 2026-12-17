const STATS = 'danitech-stats'
const CONTROLS = 'danitech-controls'

export function isChristmasSeason(date = new Date()) {
  const month = date.getMonth()
  const day = date.getDate()
  return month === 11 || (month === 0 && day < 2)
}

export function loadControls() {
  try {
    return { showDrone: true, showChristmas: true, ...JSON.parse(localStorage.getItem(CONTROLS) || '{}') }
  } catch {
    return { showDrone: true, showChristmas: true }
  }
}

export function saveControls(next) {
  localStorage.setItem(CONTROLS, JSON.stringify(next))
  window.dispatchEvent(new Event('danitech-controls'))
}

export function christmasOn() {
  const controls = loadControls()
  return controls.showChristmas !== false && isChristmasSeason()
}

export function trackVisit() {
  const stats = loadStats()
  stats.visits += 1
  stats.lastVisit = new Date().toISOString()
  localStorage.setItem(STATS, JSON.stringify(stats))
}

export function loadStats() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STATS) || '{}')
    return { visits: 0, lastVisit: null, ...parsed }
  } catch {
    return { visits: 0, lastVisit: null }
  }
}
