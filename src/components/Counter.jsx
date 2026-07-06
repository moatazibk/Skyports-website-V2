import { useEffect, useRef, useState } from 'react'

/** Counts up to `end` with an ease-out animation once scrolled into view. */
export default function Counter({ end, suffix = '', className = '' }) {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.unobserve(node)
        if (prefersReducedMotion) {
          setValue(end)
          return
        }
        const duration = 1900
        const start = performance.now()
        function tick(now) {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setValue(Math.round(end * eased))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [end])

  return (
    <strong ref={ref} className={className}>
      {value.toLocaleString()}
      {suffix}
    </strong>
  )
}
