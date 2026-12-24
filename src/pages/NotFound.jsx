import { useEffect } from 'react'
import { ButtonLink } from '../components/Links'

export default function NotFound() {
  // Keep missing pages out of search results.
  useEffect(() => {
    const tag = document.createElement('meta')
    tag.name = 'robots'
    tag.content = 'noindex'
    document.head.append(tag)
    return () => tag.remove()
  }, [])

  return (
    <section className="hero not-found">
      <h1>Nothing out here but stars</h1>
      <p className="lead">This page doesn’t exist, or its address has changed.</p>
      <div className="button-row">
        <ButtonLink to="/" kind="main">
          Go to the home page
        </ButtonLink>
        <ButtonLink to="/projects">View projects</ButtonLink>
      </div>
    </section>
  )
}
