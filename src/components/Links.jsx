import Link from './Link'

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M5 15 15 5M5 5h10v10" />
    </svg>
  )
}

function NewTabLink({ href, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <Arrow />
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

// kind: 'main' (green), 'soft' (dark green) or 'plain' (outline)
export function ButtonLink({ to, href, download, kind = 'plain', children }) {
  const className = `button button--${kind}`
  if (to) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    )
  }
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    )
  }
  return (
    <NewTabLink href={href} className={className}>
      {children}
    </NewTabLink>
  )
}

export function TextLink({ to, href, children }) {
  if (to) {
    return (
      <Link to={to} className="text-link">
        {children}
      </Link>
    )
  }
  return (
    <NewTabLink href={href} className="text-link">
      {children}
    </NewTabLink>
  )
}
