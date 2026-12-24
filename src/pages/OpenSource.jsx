import { openSource, profile } from '../data'
import useMergedWork, { allPullRequestsUrl } from '../hooks/useMergedWork'
import Intro from '../components/Intro'
import { ButtonLink, TextLink } from '../components/Links'

const month = new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })

export default function OpenSource() {
  const { highlight } = openSource
  const { rows, live } = useMergedWork()
  return (
    <>
      <Intro title="Open source">Fixes and features I’ve had merged into other people’s projects.</Intro>

      <section className="card card--padded">
        <div className="title-row">
          <h2>{highlight.title}</h2>
          <span className="pill">{highlight.merged}</span>
        </div>
        <p className="summary">{highlight.summary}</p>
        <p>{highlight.detail}</p>
        <div className="split">
          <span className="tech">{highlight.tech}</span>
          <TextLink href={highlight.link.href}>{highlight.link.label}</TextLink>
        </div>
      </section>

      <section className="stack">
        <h2>Merged work</h2>
        <table>
          <thead>
            <tr>
              <th scope="col">Project</th>
              <th scope="col">Merged PRs</th>
              <th scope="col">Last update</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.owner}/${row.name}`}>
                <th scope="row">
                  <a href={`https://github.com/${row.owner}/${row.name}`}>{row.name}</a>
                  <span>{row.owner}</span>
                </th>
                <td>{row.merged}</td>
                <td>{month.format(new Date(row.updatedAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="split">
          <p className="note">
            {live ? 'Updated live from GitHub.' : 'From my 10 most recent pull requests.'}
          </p>
          <TextLink href={allPullRequestsUrl}>See all on GitHub</TextLink>
        </div>
      </section>

      <section className="split sponsor">
        <p className="summary">Find my open-source work useful? You can support it on GitHub.</p>
        <ButtonLink href={profile.sponsors} kind="soft">
          Sponsor
        </ButtonLink>
      </section>
    </>
  )
}
