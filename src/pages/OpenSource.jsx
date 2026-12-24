import { useState } from 'react'
import { profile } from '../data'
import usePullRequests, { allPullRequestsUrl } from '../hooks/usePullRequests'
import Intro from '../components/Intro'
import { ButtonLink, TextLink } from '../components/Links'
import PullRequestCard from '../components/PullRequestCard'

const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

const formatMonth = (date) => month.format(new Date(date))

function Contribution({ item, onOpen }) {
  return (
    <div className="contribution">
      <h3>
        <button type="button" aria-haspopup="dialog" onClick={onOpen}>
          {item.title}
        </button>
      </h3>
      <span className="contribution__repository">{item.repository}</span>
      <time dateTime={item.mergedAt}>{formatMonth(item.mergedAt)}</time>
      <svg
        className="contribution__chevron"
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
      >
        <path d="m7 4 6 6-6 6" />
      </svg>
    </div>
  )
}

export default function OpenSource() {
  const { items, live } = usePullRequests()
  const [selected, setSelected] = useState(null)
  return (
    <>
      <Intro title="Open source">
        Fixes and features I’ve had merged into other people’s projects. Select one to see what I did.
      </Intro>

      <section className="stack">
        <h2>Merged pull requests</h2>
        <div className="contributions">
          {items.map((item) => (
            <Contribution
              key={`${item.repository}#${item.number}`}
              item={item}
              onOpen={() => setSelected(item)}
            />
          ))}
        </div>
        <div className="split">
          <p className="note">{live ? 'Updated live from GitHub.' : 'Saved list, newest first.'}</p>
          <TextLink href={allPullRequestsUrl}>See all on GitHub</TextLink>
        </div>
      </section>

      <section className="split sponsor">
        <p className="summary">Find my open-source work useful? You can support it on GitHub.</p>
        <ButtonLink href={profile.sponsors} icon="heart" kind="soft">
          Sponsor
        </ButtonLink>
      </section>

      {selected && (
        <PullRequestCard
          item={selected}
          date={formatMonth(selected.mergedAt)}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  )
}
