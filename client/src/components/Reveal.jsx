import { useEffect, useRef, useState } from 'react'

// True when we are allowed to animate (the browser supports it and the
// visitor has not asked for reduced motion)
function canAnimate() {
  return (
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

// Fades its content up into place the first time it scrolls into view.
function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  // If we cannot animate, start visible so content is never hidden
  const [visible, setVisible] = useState(() => !canAnimate())

  useEffect(() => {
    if (visible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect() // only animate once
        }
      },
      { rootMargin: '0px 0px -8% 0px' }
    )

    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      className={`transition duration-700 ease-out motion-reduce:transition-none ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  )
}

export default Reveal