import { profile } from '../data'
import { useRouter } from '../hooks/useRouter'
import Link from './Link'

const navLinks = [
  { label: 'About', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Open Source', href: '/open-source' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
]

export default function Header() {
  const { path } = useRouter()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="logo-node logo-node--flicker" aria-label="Go to the About page">
          <img src="/Logo.png" alt="" className="brand-logo" decoding="async" />
        </Link>
        <div className="site-header__text">
          <p className="brand-name">{profile.name}</p>
          <nav aria-label="Main">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href} aria-current={path === link.href ? 'page' : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  )
}
