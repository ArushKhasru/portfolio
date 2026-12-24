import { useCallback, useEffect, useMemo, useState } from 'react'
import { RouterContext } from '../hooks/useRouter'

// Old addresses that should keep working.
const movedPaths = {
  '/about': '/',
  '/open-prs': '/open-source',
  '/education': '/experience',
}

function resolvePath(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return movedPaths[path] ?? path
}

export default function Router({ children }) {
  const [path, setPath] = useState(() => resolvePath(window.location.pathname))

  useEffect(() => {
    const syncPath = () => {
      const nextPath = resolvePath(window.location.pathname)
      if (nextPath !== window.location.pathname) {
        window.history.replaceState({}, '', nextPath)
      }
      setPath(nextPath)
    }

    syncPath()
    window.addEventListener('popstate', syncPath)
    return () => window.removeEventListener('popstate', syncPath)
  }, [])

  const navigate = useCallback((nextPath) => {
    if (nextPath !== window.location.pathname) {
      window.history.pushState({}, '', nextPath)
      setPath(nextPath)
    }
    window.scrollTo(0, 0)
  }, [])

  const router = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext value={router}>{children}</RouterContext>
}
