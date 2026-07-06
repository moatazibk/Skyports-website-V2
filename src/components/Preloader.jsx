import { useEffect, useState } from 'react'

const SEEN_KEY = 'skyports-preloader-seen'

function hasBeenSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === 'true'
  } catch {
    return false
  }
}

/** One-time splash shown on the first page load of a browser session. */
export default function Preloader() {
  const [hidden, setHidden] = useState(hasBeenSeen)

  useEffect(() => {
    if (hidden) return
    const timer = setTimeout(() => {
      setHidden(true)
      try {
        sessionStorage.setItem(SEEN_KEY, 'true')
      } catch {
        // sessionStorage unavailable — preloader will just replay next load
      }
    }, 1350)
    return () => clearTimeout(timer)
  }, [hidden])

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] grid place-items-center bg-navy-2 transition-all duration-500 ${
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <img src="/assets/skyports-logo-white.png" alt="Sky Ports logo" className="mx-auto mb-5 w-[130px]" />
        <div className="mx-auto h-[3px] w-40 overflow-hidden rounded-full bg-white/15">
          <span className="block h-full w-2/5 animate-[load-line_1.3s_ease-in-out_infinite] bg-brand" />
        </div>
      </div>
    </div>
  )
}
