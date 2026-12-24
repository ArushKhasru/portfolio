import { featured, highlights, profile } from '../data'
import { ButtonLink, TextLink } from '../components/Links'
import Picture from '../components/Picture'
import Link from '../components/Link'

export default function About() {
  return (
    <>
      <section className="hero">
        <h1>
          <span>Hi, I’m Arush.</span> I build full-stack apps and AI tools.
        </h1>
        <div className="hero__columns">
          <div className="hero__text">
            <p className="lead">
              I work across React, Next.js, TypeScript and Python, from the interface to the API behind it. At
              Handshake AI, I also evaluate how well language models reason and follow instructions.
            </p>
            {profile.lookingFor && (
              <p className="lead">
                Looking for: <span className="accent">{profile.lookingFor}</span>
              </p>
            )}
            <div className="button-row">
              <ButtonLink to="/projects" kind="main">
                View projects
              </ButtonLink>
              <ButtonLink href={profile.booking} icon="calendar" kind="soft">
                Book a call
              </ButtonLink>
              <ButtonLink href={profile.cv} download>
                Download CV
              </ButtonLink>
            </div>
          </div>
          <div className="highlights">
            {highlights.map((item) => (
              <Link key={item.title} to="/experience">
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="stack">
        <div className="split">
          <h2>Featured work</h2>
          <TextLink to="/projects">All projects</TextLink>
        </div>
        <div className="cards">
          {featured.map((project) => (
            <article key={project.name} className="card">
              <Picture image={project.image} className="picture--card" eager />
              <div className="card__body">
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
                <p className="tech">{project.tech}</p>
                <div className="link-row card__links">
                  {project.links.map((link) => (
                    <TextLink key={link.label} href={link.href}>
                      {link.label}
                    </TextLink>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <article className="card card--wide">
          <div>
            <div className="title-row">
              <h3>Hermes WebUI</h3>
              <span className="pill">Merged Sep 2026</span>
            </div>
            <p>
              Open-source fix for a crash that stopped chats from starting, with regression tests that
              reproduce the failure.
            </p>
          </div>
          <div className="link-row">
            <TextLink href="https://github.com/nesquena/hermes-webui/pull/7398">View PR</TextLink>
            <TextLink to="/open-source">All open source</TextLink>
          </div>
        </article>
      </section>
    </>
  )
}
