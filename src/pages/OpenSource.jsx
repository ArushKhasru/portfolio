import { profile } from '../data'
import usePullRequests, { allPullRequestsUrl } from '../hooks/usePullRequests'
import Intro from '../components/Intro'
import { ButtonLink, TextLink } from '../components/Links'

const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function Contribution({ repository, number, title, summary, detail, tech, mergedAt }) {
  return (
    <details className="contribution">
      <summary>
        <h3>{title}</h3>
        <span className="contribution__repository">{repository}</span>
        <time dateTime={mergedAt}>{month.format(new Date(mergedAt))}</time>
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
          <path d="m4 7 6 6 6-6" />
        </svg>
      </summary>
      <div className="contribution__body">
        {summary && <p className="summary">{summary}</p>}
        {detail && <p>{detail}</p>}
        <div className="split">
          {tech && <span className="tech">{tech}</span>}
          <TextLink href={`https://github.com/${repository}/pull/${number}`}>View PR #{number}</TextLink>
        </div>
      </div>
    </details>
  )
}

export default function OpenSource() {
  const { items, live } = usePullRequests()
  return (
    <>
      <Intro title="Open source">
        Fixes and features I’ve had merged into other people’s projects. Select one to see what I did.
      </Intro>

      <section className="stack">
        <h2>Merged pull requests</h2>
        <div className="contributions">
          {items.map((item) => (
            <Contribution key={`${item.repository}#${item.number}`} {...item} />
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
    </>
  )
}
