import { useRouter } from '../hooks/useRouter'

export default function Link({ to, children, ...props }) {
  const { navigate } = useRouter()

  const handleClick = (event) => {
    // Let the browser handle new tabs and new windows.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  )
}
