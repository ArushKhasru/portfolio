import { useEffect, useRef } from 'react'
import { ButtonLink } from './Links'

// A glass card over the page. The browser's own dialog keeps keyboard focus
// inside, closes on Escape and returns focus to the row that opened it.
export default function PullRequestCard({ item, date, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  const close = () => dialogRef.current.close()

  return (
    <dialog
      ref={dialogRef}
      className="pr-card"
      aria-labelledby="pr-card-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && close()}
    >
      <div className="pr-card__content">
        <div className="pr-card__header">
          <div>
            <p className="pr-card__repository">{item.repository}</p>
            <h2 id="pr-card-title">{item.title}</h2>
          </div>
          <button type="button" className="pr-card__close" aria-label="Close" onClick={close}>
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="m5 5 10 10M15 5 5 15" />
            </svg>
          </button>
        </div>
        {item.summary && <p className="summary">{item.summary}</p>}
        {item.detail && <p>{item.detail}</p>}
        {item.tech && <p className="tech">{item.tech}</p>}
        <div className="split pr-card__footer">
          <span className="pill">Merged {date}</span>
          <ButtonLink href={`https://github.com/${item.repository}/pull/${item.number}`} kind="soft">
            View PR #{item.number}
          </ButtonLink>
        </div>
      </div>
    </dialog>
  )
}
