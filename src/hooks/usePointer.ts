import { useEffect } from 'react'
export function usePointer(disabled: boolean) {
  useEffect(() => {
    if (
      disabled ||
      !matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)')
        .matches
    )
      return
    const cursor = document.createElement('div')
    cursor.className = 'cursor'
    document.body.append(cursor)
    let previous: HTMLElement | null = null
    function reset() {
      if (previous) previous.style.transform = ''
      previous = null
      cursor.style.opacity = '0'
    }
    function move(e: PointerEvent) {
      const target = (e.target as Element).closest<HTMLElement>(
        '.button,nav a,.panel',
      )
      if (previous !== target) reset()
      cursor.style.opacity = (e.target as Element).closest('.mask') ? '0' : '1'
      cursor.style.transform =
        'translate3d(' +
        e.clientX +
        'px,' +
        e.clientY +
        'px,0) scale(' +
        (target ? 1.45 : 1) +
        ')'
      if (!target) return
      previous = target
      const box = target.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width - 0.5,
        y = (e.clientY - box.top) / box.height - 0.5
      target.style.transform = target.classList.contains('panel')
        ? 'perspective(1000px) rotateX(' +
          -y * 4 +
          'deg) rotateY(' +
          x * 4 +
          'deg)'
        : 'translate(' + x * 7 + 'px,' + y * 6 + 'px)'
    }
    document.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', reset)
    return () => {
      reset()
      cursor.remove()
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', reset)
    }
  }, [disabled])
}
