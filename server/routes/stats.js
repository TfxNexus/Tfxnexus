import { Router } from 'express'

const router = Router()

// Shared in-memory cache for all stat endpoints, so we're not hitting
// third-party APIs (osu!, chess.com, YouTube, etc.) on every single
// page load. TTL is generous since these stats don't change minute to
// minute; keeps us well clear of rate limits under real traffic.
const cache = new Map() // key -> { data, expires }
const DEFAULT_TTL_MS = 10 * 60 * 1000

async function cached(key, ttlMs, fetcher) {
  const hit = cache.get(key)
  if (hit && hit.expires > Date.now()) return hit.data
  const data = await fetcher()
  cache.set(key, { data, expires: Date.now() + ttlMs })
  return data
}

// Clash APIs share their auth and error format. Errors carry a short code (never the
// key or the IP) so a failed card can be diagnosed from the browser.
async function clashPlayer(label, keyName, base, tag) {
  const key = process.env[keyName]?.trim()
  if (!key) throw new Error(`${keyName} is not set`)
  const r = await fetch(`${base}/players/${encodeURIComponent(tag)}`, {
    headers: { Authorization: `Bearer ${key}`, Accept: 'application/json' },
  })
  if (!r.ok) {
    const body = await r.text()
    console.error(`${label} error:`, r.status, body)
    let code
    try { code = JSON.parse(body).reason } catch { /* not JSON, e.g. a proxy error page */ }
    throw new Error([label, r.status, code].filter(Boolean).join(' '))
  }
  return r.json()
}

// Draftout — the JSON endpoint behind its profile pages (undocumented, so it may change).
router.get('/stats/draftout', async (req, res) => {
  const username = process.env.DRAFTOUT_USERNAME || 'TfxNexus'
  try {
    const data = await cached(`draftout:${username}`, DEFAULT_TTL_MS, async () => {
      const r = await fetch(`https://draftoutmc.com/api/stats/${encodeURIComponent(username)}?page=1&filter=competitive`, {
        headers: { 'User-Agent': 'portfolio-site/1.0', Accept: 'application/json' },
      })
      if (!r.ok) throw new Error(`Draftout ${r.status}`)
      const { player, record, aggregate } = await r.json()
      if (player?.elo == null) throw new Error('Draftout returned no rating')
      return {
        username,
        elo: player.elo,
        peakElo: aggregate?.peakElo ?? null,
        winRate: Number.isFinite(record?.winRate) ? Math.round(record.winRate * 1000) / 10 : null,
        bestStreak: aggregate?.bestStreak ?? null,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('draftout stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch Draftout stats', reason: e.message })
  }
})

// MCSR Ranked — public API, no key needed. Times are in milliseconds.
router.get('/stats/mcsr', async (req, res) => {
  const username = process.env.MCSR_USERNAME || 'TfxNexus'
  try {
    const data = await cached(`mcsr:${username}`, DEFAULT_TTL_MS, async () => {
      const r = await fetch(`https://api.mcsrranked.com/users/${encodeURIComponent(username)}`, {
        headers: { 'User-Agent': 'portfolio-site/1.0' },
      })
      if (!r.ok) throw new Error(`MCSR ${r.status}`)
      const { data: user } = await r.json()
      if (!user) throw new Error('MCSR player not found')
      const total = user.statistics?.total
      return {
        elo: user.eloRate ?? null,
        bestTimeMs: total?.bestTime?.ranked ?? null,
        wins: total?.wins?.ranked ?? null,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('mcsr stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch MCSR stats' })
  }
})

// osu! — API v2 with client credentials OAuth
// Needs OSU_CLIENT_ID and OSU_CLIENT_SECRET from https://osu.ppy.sh/home/account/edit (OAuth section)
router.get('/stats/osu', async (req, res) => {
  try {
    const data = await cached('osu:TfxNexus', DEFAULT_TTL_MS, async () => {
      // Step 1: get access token
      const tokenRes = await fetch('https://osu.ppy.sh/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_id: process.env.OSU_CLIENT_ID,
          client_secret: process.env.OSU_CLIENT_SECRET,
          grant_type: 'client_credentials',
          scope: 'public',
        }),
      })
      if (!tokenRes.ok) {
        const err = await tokenRes.text()
        console.error('osu token error:', err)
        throw new Error('osu token failed')
      }
      const { access_token } = await tokenRes.json()

      // Step 2: get user stats
      const userRes = await fetch(
        'https://osu.ppy.sh/api/v2/users/Tfx%20Nexus/osu?key=username',
        { headers: { Authorization: `Bearer ${access_token}` } }
      )
      if (!userRes.ok) {
        const err = await userRes.text()
        console.error('osu user error:', err)
        throw new Error('osu user fetch failed')
      }
      const user = await userRes.json()
      const s = user.statistics

      return {
        rank: s?.global_rank ?? null,
        countryRank: s?.country_rank ?? null,
        pp: s?.pp ? parseFloat(s.pp).toFixed(0) : null,
        accuracy: s?.hit_accuracy ? parseFloat(s.hit_accuracy).toFixed(2) : null,
        playCount: s?.play_count ?? null,
        country: user.country_code ?? null,
        level: s?.level?.current ?? null,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('osu stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch osu stats' })
  }
})

// Chess.com — fully public, no API key needed
router.get('/stats/chess', async (req, res) => {
  try {
    const data = await cached('chess:Tfx_Nexus', DEFAULT_TTL_MS, async () => {
      const r = await fetch('https://api.chess.com/pub/player/Tfx_Nexus/stats', {
        headers: { 'User-Agent': 'portfolio-site/1.0' },
      })
      if (!r.ok) throw new Error(`Chess.com ${r.status}`)
      const d = await r.json()
      return {
        rapid: d.chess_rapid?.last?.rating ?? null,
        blitz: d.chess_blitz?.last?.rating ?? null,
        bullet: d.chess_bullet?.last?.rating ?? null,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('chess stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch chess stats' })
  }
})

// Clash Royale — requires API key from https://developer.clashroyale.com
// IMPORTANT: you must whitelist your Render server IP in the developer portal
router.get('/stats/clashroyale', async (req, res) => {
  try {
    const data = await cached('clashroyale:8GC8LR2C', DEFAULT_TTL_MS, async () => {
      const d = await clashPlayer('Clash Royale', 'CLASH_ROYALE_API_KEY', process.env.CLASH_ROYALE_API_BASE || 'https://api.clashroyale.com/v1', '#8GC8LR2C')
      return {
        name: d.name,
        trophies: d.trophies,
        bestTrophies: d.bestTrophies,
        level: d.expLevel,
        wins: d.wins,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('clashroyale stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch Clash Royale stats', reason: e.message })
  }
})

// Clash of Clans — requires API key from https://developer.clashofclans.com
// IMPORTANT: you must whitelist your Render server IP in the developer portal
router.get('/stats/clashofclans', async (req, res) => {
  try {
    const data = await cached('clashofclans:89LC00PL8', DEFAULT_TTL_MS, async () => {
      const d = await clashPlayer('Clash of Clans', 'CLASH_OF_CLANS_API_KEY', process.env.CLASH_OF_CLANS_API_BASE || 'https://api.clashofclans.com/v1', '#89LC00PL8')
      return {
        name: d.name,
        townHallLevel: d.townHallLevel,
        trophies: d.trophies,
        bestTrophies: d.bestTrophies,
        warStars: d.warStars,
      }
    })
    res.json(data)
  } catch (e) {
    console.error('clashofclans stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch Clash of Clans stats', reason: e.message })
  }
})

// YouTube Data API v3
// Get your API key from https://console.cloud.google.com — enable YouTube Data API v3
router.get('/stats/youtube', async (req, res) => {
  try {
    const data = await cached('youtube:TfxNexusOsu', DEFAULT_TTL_MS, async () => {
      const r = await fetch(
        `https://www.googleapis.com/youtube/v3/channels?part=statistics&forHandle=TfxNexusOsu&key=${process.env.YOUTUBE_API_KEY}`
      )
      if (!r.ok) {
        const err = await r.text()
        console.error('YouTube error:', r.status, err)
        throw new Error(`YouTube ${r.status}`)
      }
      const d = await r.json()
      if (d.error) {
        console.error('YouTube API error:', JSON.stringify(d.error))
        throw new Error(d.error.message)
      }
      const stats = d.items?.[0]?.statistics
      if (!stats) {
        console.error('YouTube: no items found, response:', JSON.stringify(d))
        throw new Error('Channel not found')
      }
      return {
        subscribers: parseInt(stats.subscriberCount),
        views: parseInt(stats.viewCount),
        videos: parseInt(stats.videoCount),
      }
    })
    res.json(data)
  } catch (e) {
    console.error('youtube stats error:', e.message)
    res.status(500).json({ error: 'Failed to fetch YouTube stats' })
  }
})

export default router