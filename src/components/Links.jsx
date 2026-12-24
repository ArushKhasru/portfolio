import Link from './Link'

const ICONS = {
  arrow: { size: 14, path: 'M5 15 15 5M5 5h10v10' },
  calendar: { size: 17, path: 'M3 4.5h14v12.5H3zM3 8.5h14M6.8 2.5v4M13.2 2.5v4M7 12.7l2.1 2 3.9-3.8' },
  heart: {
    size: 17,
    path: 'M10 16.8S2.7 12.6 2.7 7.6A3.9 3.9 0 0 1 10 5.7a3.9 3.9 0 0 1 7.3 1.9c0 5-7.3 9.2-7.3 9.2Z',
  },
}

function Icon({ name }) {
  const { size, path } = ICONS[name]
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <path d={path} />
    </svg>
  )
}

// Shows an arrow after the text, or the given icon before it.
function NewTabLink({ href, icon, children, ...props }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
      {icon && <Icon name={icon} />}
      {children}
      {!icon && <Icon name="arrow" />}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  )
}

// kind: 'main' (green), 'soft' (dark green) or 'plain' (outline)
// icon: 'calendar' or 'heart'
export function ButtonLink({ to, href, download, icon, kind = 'plain', children }) {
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
    <NewTabLink href={href} icon={icon} className={className}>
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
