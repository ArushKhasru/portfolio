import { useEffect, useState } from 'react'
import { openSource, profile } from '../data'

const CACHE_KEY = 'portfolio-pull-requests'
const CACHE_FOR = 5 * 60 * 1000
const PER_PAGE = 100
const SUMMARY_LENGTH = 320

const query = `is:pr is:merged author:${profile.githubUsername} -user:${profile.githubUsername}`
export const allPullRequestsUrl = `https://github.com/search?q=${encodeURIComponent(
  `is:pr author:${profile.githubUsername} -user:${profile.githubUsername}`,
)}&type=pullrequests`

const keyOf = ({ repository, number }) => `${repository}#${number}`
const written = new Map(openSource.pullRequests.map((item) => [keyOf(item), item]))

function readCache() {
  try {
    const { savedAt, items } = JSON.parse(sessionStorage.getItem(CACHE_KEY))
    return Date.now() - savedAt < CACHE_FOR ? items : null
  } catch {
    return null
  }
}

// The first paragraph or list item of a GitHub description, as plain text.
function firstParagraph(body) {
  const block = (body ?? '')
    .replace(/\r/g, '')
    .replace(/<!--[\s\S]*?-->|```[\s\S]*?```/g, '')
    .replace(/^\s*(#|>|\||<|!\[|(close|fix|resolve)[sd]*:? #\d).*$/gim, '')
    .split(/\n\s*\n|\n(?=\s*[-*+] )/)
    .map((text) => text.trim())
    .find((text) => text && !text.endsWith(':'))
  if (!block) return ''
  const text = block
    .replace(/^[-*+] (\[.\] )?/, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
  if (text.length <= SUMMARY_LENGTH) return text
  return `${text.slice(0, text.lastIndexOf(' ', SUMMARY_LENGTH))}…`
}

function toPullRequest(item) {
  const repository = item.repository_url.split('/').slice(-2).join('/')
  const pullRequest = { repository, number: item.number, mergedAt: item.pull_request.merged_at }
  return {
    title: item.title,
    summary: firstParagraph(item.body),
    ...written.get(keyOf(pullRequest)),
    ...pullRequest,
  }
}

async function fetchPullRequests(signal) {
  const response = await fetch(
    `https://api.github.com/search/issues?q=${encodeURIComponent(query)}&sort=updated&order=desc&per_page=${PER_PAGE}`,
    { headers: { Accept: 'application/vnd.github+json' }, signal },
  )
  if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
  const items = ((await response.json()).items ?? [])
    .map(toPullRequest)
    .filter(({ repository }) => !openSource.excludedRepositories.includes(repository.split('/')[1]))
    .sort((a, b) => b.mergedAt.localeCompare(a.mergedAt))
  if (items.length === 0) throw new Error('GitHub returned no merged pull requests')
  return items
}

// Merged pull requests, newest first. Starts from the list in data.js, so the
// page is never empty, then switches to GitHub's current list.
export default function usePullRequests() {
  const [state, setState] = useState(() => {
    const cached = readCache()
    return cached ? { items: cached, live: true } : { items: openSource.pullRequests, live: false }
  })

  useEffect(() => {
    if (state.live) return undefined
    const controller = new AbortController()
    fetchPullRequests(controller.signal)
      .then((items) => {
        setState({ items, live: true })
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), items }))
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
