import { useEffect, useState } from 'react'
import { checkHealth } from '../api/chatApi'

// Phase 1: right after the page opens, check often while the server wakes up.
const FAST_RETRY_MS = 3000
const FAST_PHASE_MS = 90_000 // longer than a typical cold start (~50 s)
// Phase 2: if it is still down, show "Offline" but keep checking slowly, so the
// page recovers on its own. Capped, so a page left open can't keep the
// free-tier server awake forever (e.g. if a CORS mistake makes every check fail).
const SLOW_RETRY_MS = 15_000
const SLOW_PHASE_MS = 10 * 60_000
const SHOW_WAKING_AFTER_MS = 1500 // a fast server never flashes the banner

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Resolves when the tab is visible (immediately if it already is). */
function untilVisible() {
  if (document.visibilityState === 'visible') return Promise.resolve()
  return new Promise((resolve) => {
    const onChange = () => {
      if (document.visibilityState === 'visible') {
        document.removeEventListener('visibilitychange', onChange)
        resolve()
      }
    }
    document.addEventListener('visibilitychange', onChange)
  })
}

/**
 * Pings the backend when the page opens and keeps retrying while it wakes up.
 * Stops checking as soon as the server answers.
 * Returns 'checking' | 'waking' | 'ready' | 'unavailable'.
 */
export default function useServerStatus() {
  const [status, setStatus] = useState('checking')

  useEffect(() => {
    let cancelled = false

    const wakingTimer = setTimeout(() => {
      if (!cancelled) setStatus((s) => (s === 'checking' ? 'waking' : s))
    }, SHOW_WAKING_AFTER_MS)

    // Check every `retryMs` until the server answers (true) or `durationMs` has passed (false).
    async function checkFor(retryMs, durationMs, pauseWhileHidden) {
      const endAt = Date.now() + durationMs
      while (!cancelled && Date.now() < endAt) {
        if (pauseWhileHidden) await untilVisible()
        if (cancelled) return false
        if (await checkHealth()) return true
        await sleep(retryMs)
      }
      return false
    }

    async function waitForServer() {
      if (await checkFor(FAST_RETRY_MS, FAST_PHASE_MS, false)) {
        if (!cancelled) setStatus('ready')
        return
      }
      if (cancelled) return
      setStatus('unavailable')

      if (await checkFor(SLOW_RETRY_MS, SLOW_PHASE_MS, true)) {
        if (!cancelled) setStatus('ready')
      }
      // Otherwise stay 'unavailable' and stop; reloading the page starts over.
    }
    waitForServer()

    return () => {
      cancelled = true
      clearTimeout(wakingTimer)
    }
  }, [])

  return status
}
