import { experience, profile } from '../data'
import Intro from '../components/Intro'
import { ButtonLink } from '../components/Links'

function Entries({ title, items }) {
  return (
    <section>
      <h2 className="entries__title">{title}</h2>
      {items.map((item) => (
        <article key={item.title} className="entry">
          <p className="entry__side">{item.when}</p>
          <div className="entry__main">
            <h3>{item.title}</h3>
            <p>{item.place}</p>
            {item.points && (
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </div>
        </article>
      ))}
    </section>
  )
}

export default function Experience() {
  return (
    <>
      <Intro
        title="Experience"
        action={
          <div className="button-row">
            <ButtonLink href={profile.cv} download kind="main">
              Download CV
            </ButtonLink>
          </div>
        }
      >
        I train and evaluate AI models, and studied computer science to master’s level.
      </Intro>
      <Entries title="Work" items={experience.work} />
      <Entries title="Education" items={experience.education} />
      <Entries title="Exams" items={experience.exams} />
    </>
  )
}
