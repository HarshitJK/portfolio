import { useEffect, useLayoutEffect, useState } from 'react'
import { profiles, type Mode } from '../data/profile'
export function useTheme() {
  const [mode, setMode] = useState<Mode>(() => {
    try {
      return localStorage.getItem('holmes') === 'cyber' ? 'cyber' : 'sd'
    } catch {
      return 'sd'
    }
  })
  const [recruiter, setRecruiter] = useState(false)
  useLayoutEffect(() => {
    document.documentElement.dataset.mode = mode
    try {
      localStorage.setItem('holmes', mode)
    } catch {
      /* Private browsing */
    }
  }, [mode])
  useEffect(() => {
    document.documentElement.classList.toggle('quiet', recruiter)
  }, [recruiter])
  const profile = profiles[mode]
  return {
    mode,
    setMode,
    cyber: mode === 'cyber',
    profile,
    recruiter,
    setRecruiter,
    pdf: '/resumes/' + encodeURIComponent(profile.pdf),
  }
}
export type Theme = ReturnType<typeof useTheme>
