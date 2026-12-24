// Unlocks are kept in this browser only; nothing is sent anywhere.
const KEY = 'achievements'
export const ACHIEVEMENTS = ['games', 'history', 'blog', 'deepforge', 'chess', 'perft', 'island', 'all']
export const ROUTES = { '/games': 'games', '/history': 'history', '/deepforge': 'deepforge', '/chess': 'chess' }
export const EVENT = 'achievement'

export function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter(id => ACHIEVEMENTS.includes(id)) : []
  } catch {
    return []
  }
}

// Returns the newly unlocked ids. Collecting everything else also unlocks "all".
export function unlock(owned, id) {
  if (!ACHIEVEMENTS.includes(id) || owned.includes(id)) return []
  const added = [id]
  if (owned.length + added.length === ACHIEVEMENTS.length - 1) added.push('all')
  return added
}

export const save = list => {
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch { /* storage blocked */ }
}

export const achieve = id => window.dispatchEvent(new CustomEvent(EVENT, { detail: id }))
