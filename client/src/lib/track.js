import { API_BASE } from './apiBase'

// Privacy-friendly event log. Sends only an event name, an id and a target to our own
// server (see server/routes/events.js). No cookies, no identifiers. Skipped entirely when
// the browser sends Do Not Track or Global Privacy Control, and in development.

export function trackingAllowed(nav = typeof navigator === 'undefined' ? {} : navigator) {
  return nav.doNotTrack !== '1' && nav.globalPrivacyControl !== true
}

export function trackEvent(event, props = {}, { enabled = import.meta.env.PROD, fetchImpl = globalThis.fetch, nav } = {}) {
  if (!enabled || !trackingAllowed(nav)) return
  try {
    fetchImpl(`${API_BASE}/api/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event, ...props }),
      keepalive: true,
    }).catch(() => {})
  } catch {
    // Analytics must never break the page.
  }
}
