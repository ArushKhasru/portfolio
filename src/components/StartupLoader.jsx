import { useEffect, useRef, useState } from 'react'

export default function StartupLoader({ onComplete }) {
  const loaderName = 'ARUSH_KHASRU'
  const [typedName, setTypedName] = useState('')
  const [lineProgress, setLineProgress] = useState(0)
  const [phase, setPhase] = useState('typing') // 'typing', 'holding', 'progressing', 'completing'
  const hasCompletedRef = useRef(false)

  const TYPE_DELAY_MS = 140
  const HOLD_DELAY_MS = 600
  const LINE_PROGRESS_DELAY_MS = 30
  const FINAL_HOLD_MS = 50

  useEffect(() => {
    let timer = undefined

    if (phase === 'typing') {
      if (typedName.length < loaderName.length) {
        timer = window.setTimeout(() => {
          setTypedName(loaderName.slice(0, typedName.length + 1))
        }, TYPE_DELAY_MS)
      } else {
        timer = window.setTimeout(() => setPhase('holding'), 0)
      }
    } else if (phase === 'holding') {
      timer = window.setTimeout(() => {
        setPhase('progressing')
      }, HOLD_DELAY_MS)
    } else if (phase === 'progressing') {
      if (lineProgress < 100) {
        timer = window.setTimeout(() => {
          setLineProgress((current) => Math.min(current + 8, 100))
        }, LINE_PROGRESS_DELAY_MS)
      } else {
        timer = window.setTimeout(() => setPhase('completing'), 0)
      }
    } else if (phase === 'completing') {
      if (!hasCompletedRef.current) {
        hasCompletedRef.current = true
        timer = window.setTimeout(() => {
          onComplete()
        }, FINAL_HOLD_MS)
      }
    }

    return () => window.clearTimeout(timer)
  }, [phase, typedName, lineProgress, onComplete, loaderName])

  return (
    <section
      className="startup-loader startup-loader--dark"
      aria-label="Loading portfolio"
    >
      <div className="startup-loader__content">
        <p className="startup-loader__name">
          <span className="startup-loader__typed">{typedName}</span>
          {phase === 'typing' && typedName.length < loaderName.length && (
            <span aria-hidden="true" className="startup-loader__caret">
              _
            </span>
          )}
        </p>
        <div className="startup-loader__line-loader" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={lineProgress}>
          <span className="startup-loader__line-loader-fill" style={{ transform: `scaleX(${lineProgress / 100})` }}></span>
        </div>
      </div>
    </section>
  )
}
