import { useEffect, useRef, useState } from 'react'
export function useVisible(enabled = true) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, set] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => set(e.isIntersecting))
    if (enabled && ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [enabled])
  return { ref, visible }
}
