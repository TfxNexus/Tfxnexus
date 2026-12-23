import { useState, useEffect } from 'react'

// Render's free tier can take a minute to wake up. Give up after a few seconds
// so callers can show their saved fallback instead of hanging on "Updating".
const DEFAULT_TIMEOUT_MS = 5000

export function useFetch(url, { timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!url) return undefined
    const controller = new AbortController()
    let timedOut = false
    const timer = setTimeout(() => { timedOut = true; controller.abort() }, timeoutMs)

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(url, { signal: controller.signal })
        if (!res.ok) throw new Error(`Request failed: ${res.status}`)
        setData(await res.json())
      } catch (err) {
        if (timedOut) setError('Request timed out')
        else if (err.name !== 'AbortError') setError(err.message)
      } finally {
        clearTimeout(timer)
        if (!controller.signal.aborted || timedOut) setLoading(false)
      }
    }

    load()
    return () => { clearTimeout(timer); controller.abort() }
  }, [url, timeoutMs])

  return { data, loading, error }
}
