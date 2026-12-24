export default function Intro({ title, children, action }) {
  return (
    <section className="intro">
      <h1>{title}</h1>
      <p className="lead">{children}</p>
      {action}
    </section>
  )
}
