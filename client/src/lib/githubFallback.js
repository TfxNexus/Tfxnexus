import projects from '../data/projects.json'
import profile from '../data/profile.json'

// Shown while the live data loads and whenever the server or GitHub is unreachable.
// Built from projects.json so it never needs separate upkeep and never invents numbers.
export function githubFallback() {
  return {
    source: 'fallback',
    username: profile.contact.github.split('/').filter(Boolean).pop(),
    profileUrl: profile.contact.github,
    updatedAt: null,
    repos: projects
      .filter(p => p.repoUrl)
      .map(p => ({
        name: p.repoUrl.split('/').filter(Boolean).pop(),
        description: p.description || null,
        url: p.repoUrl,
        language: null,
        stars: null,
        pushedAt: null,
      })),
    activity: { weeks: Array(12).fill(0), total: 0 },
  }
}
