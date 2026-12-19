// Motion is on unless the OS asks for reduced motion or the visitor turned it off (remembered in localStorage).
const KEY = 'motion'

export function initialMotion() {
  const saved = localStorage.getItem(KEY)
  if (saved === 'on' || saved === 'off') return saved
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on'
}

export function applyMotion(value, persist = false) {
  document.documentElement.dataset.motion = value
  if (persist) localStorage.setItem(KEY, value)
}
