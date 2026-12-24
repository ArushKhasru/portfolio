import { profile } from '../data'
import { ButtonLink } from './Links'

export default function Footer() {
  return (
    <footer>
      <div className="split split--end">
        <div className="footer__contact">
          <h2>Let’s talk</h2>
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <ButtonLink href={profile.booking} icon="calendar" kind="soft">
          Book a call
        </ButtonLink>
      </div>
      <div className="split footer__bottom">
        <span>© arushkhasru.me · {new Date().getFullYear()}</span>
        <div className="link-row">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.x} target="_blank" rel="noopener noreferrer">
            X
          </a>
        </div>
      </div>
    </footer>
  )
}
