import { projects } from '../data'
import Intro from '../components/Intro'
import Picture from '../components/Picture'
import { TextLink } from '../components/Links'

function Visual({ project, eager }) {
  if (project.commands) {
    return (
      <div className="commands">
        {project.commands.map((command) => (
          <code key={command}>{command}</code>
        ))}
      </div>
    )
  }
  return <Picture image={project.image} eager={eager} />
}

const Work = ({ items }) =>
  items?.length ? (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  ) : null

const Links = ({ project }) => (
  <>
    <div className="link-row">
      {project.links.map((link) => (
        <TextLink key={link.label} href={link.href}>
          {link.label}
        </TextLink>
      ))}
    </div>
    {project.note && <p className="note">{project.note}</p>}
  </>
)

export default function Projects() {
  const [lead, ...rest] = projects
  return (
    <>
      <Intro title="Projects">Web apps, AI tools and a command-line assistant.</Intro>
      <section className="projects">
        <article className="project-lead">
          <Visual project={lead} eager />
          <div className="project-lead__text">
            <div>
              <h2>{lead.name}</h2>
              <p className="summary">{lead.summary}</p>
              <p className="tech">{lead.tech}</p>
              <Links project={lead} />
            </div>
            <Work items={lead.work} />
          </div>
        </article>
        {rest.map((project) => {
          const hasVisual = project.commands || project.image
          return (
            <article key={project.name} className="project">
              {hasVisual && (
                <div className="project__visual">
                  <Visual project={project} />
                </div>
              )}
              <div className="project__text">
                <h2>{project.name}</h2>
                <p className="summary">{project.summary}</p>
                <Work items={project.work} />
                <p className="tech">{project.tech}</p>
                <Links project={project} />
              </div>
            </article>
          )
        })}
      </section>
    </>
  )
}
