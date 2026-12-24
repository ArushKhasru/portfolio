import { useEffect } from 'react'
import { profile } from '../data'

const START_DELAY = 1000
const TYPE_DELAY = 150
const HOLD_DELAY = 1000
const ERASE_DELAY = 100
const RESTART_DELAY = 500
// Browsers show the web address when a title is empty, so use an invisible character.
const BLANK = '\u200B'

// Search engines may save the title halfway through, so they keep the full one.
const isCrawler = () => /bot|crawl|spider|slurp/i.test(navigator.userAgent)
const prefersLessMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Shows the page's own title, then types the name in the browser tab and removes
// it again from the front. The full title comes back while the tab is in the
// background, so people can still find it.
export default function useTypedTitle(pageTitle) {
  useEffect(() => {
    document.title = pageTitle
    if (isCrawler() || prefersLessMotion()) return undefined

    const name = profile.name
    let timer
    let text = ''
    let erasing = false

    const tick = () => {
      let delay
      if (erasing) {
        text = text.slice(1)
        erasing = text !== ''
        delay = erasing ? ERASE_DELAY : RESTART_DELAY
      } else {
        text = name.slice(0, text.length + 1)
        erasing = text === name
        delay = erasing ? HOLD_DELAY : TYPE_DELAY
      }
      document.title = text || BLANK
      timer = window.setTimeout(tick, delay)
    }

    const start = () => {
      window.clearTimeout(timer)
      document.title = pageTitle
      text = ''
      erasing = false
      if (!document.hidden) timer = window.setTimeout(tick, START_DELAY)
    }

    start()
    document.addEventListener('visibilitychange', start)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', start)
    }
  }, [pageTitle])
}
