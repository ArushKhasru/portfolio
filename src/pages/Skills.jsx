import { Fragment } from 'react'
import { skills } from '../data'
import Intro from '../components/Intro'
import Link from '../components/Link'

export default function Skills() {
  return (
    <>
      <Intro title="Skills">What I work with, and where you can see me using it.</Intro>
      <div>
        {skills.map((skill) => (
          <section key={skill.group} className="entry">
            <h2 className="entry__side">{skill.group}</h2>
            <div className="entry__main">
              <p className="skill-items">{skill.items}</p>
              {skill.usedIn && (
                <p className="used-in">
                  Used in{' '}
                  {skill.usedIn.map((name, i) => (
                    <Fragment key={name}>
                      {i > 0 && ', '}
                      <Link to={name === 'Handshake AI' ? '/experience' : '/projects'}>{name}</Link>
                    </Fragment>
                  ))}
                </p>
              )}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
