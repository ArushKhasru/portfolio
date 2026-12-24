import { useEffect, useState } from 'react'
import { openSource, profile } from '../data'

const CACHE_KEY = 'portfolio-merged-work'
const CACHE_FOR = 5 * 60 * 1000
const PER_PAGE = 100

const query = `is:pr is:merged author:${profile.githubUsername} -user:${profile.githubUsername}`
export const allPullRequestsUrl = `https://github.com/search?q=${encodeURIComponent(
  `is:pr author:${profile.githubUsername} -user:${profile.githubUsername}`,
)}&type=pullrequests`

function readCache() {
  try {
    const { savedAt, rows } = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    return Date.now() - savedAt < CACHE_FOR ? rows : null
  } catch {
    return null
  }
}

function groupByRepository(items) {
  const rows = new Map()
  for (const item of items) {
    const [owner, name] = item.repository_url.split('/').slice(-2)
    if (openSource.excludedRepositories.includes(name)) continue
    const row = rows.get(`${owner}/${name}`) ?? { owner, name, merged: 0, updatedAt: item.updated_at }
    row.merged += 1
    if (item.updated_at > row.updatedAt) row.updatedAt = item.updated_at
    rows.set(`${owner}/${name}`, row)
  }
  return [...rows.values()].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
}

async function fetchMergedWork(signal) {
  const response = await fetch(
    `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=${PER_PAGE}`,
    { headers: { Accept: 'application/vnd.github+json' }, signal },
  )
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
  const rows = groupByRepository((await response.json()).items ?? [])
  if (rows.length === 0) throw new Error('GitHub returned no merged pull requests')
  return rows
}

// Merged pull requests by repository. Starts from the saved list in data.js, so
// the table is never empty, then switches to GitHub's current numbers.
export default function useMergedWork() {
  const [state, setState] = useState(() => {
    const cached = readCache()
    return cached ? { rows: cached, live: true } : { rows: openSource.fallback, live: false }
  })

  useEffect(() => {
    if (state.live) return undefined
    const controller = new AbortController()
    fetchMergedWork(controller.signal)
      .then((rows) => {
        setState({ rows, live: true })
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), rows }))
        } catch {
          // Storage can be turned off. The page still works without it.
        }
      })
      .catch(() => {
        // Keep showing the saved list.
      })
    return () => controller.abort()
  }, [state.live])

  return state
}
