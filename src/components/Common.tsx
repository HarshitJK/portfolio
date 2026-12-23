import { Component, type ReactNode } from 'react'
import { ArrowDownToLine, Github, Linkedin } from 'lucide-react'
import { social } from '../data/profile'
import type { Theme } from '../themes/useTheme'
import { Glare } from './reactbits/Effects'
export class Boundary extends Component<{
  children: ReactNode
  fallback?: ReactNode
  fail?: () => void
}> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.fail?.()
  }
  render() {
    return this.state.failed
      ? (this.props.fallback ?? null)
      : this.props.children
  }
}
export function Socials() {
  return (
    <div className="social flex items-center gap-5">
      <a
        href={social.GitHub}
        aria-label="GitHub"
        target="_blank"
        rel="noreferrer"
      >
        <Github />
      </a>
      <a
        href={social.LinkedIn}
        aria-label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        <Linkedin />
      </a>
    </div>
  )
}
export function Download({ pdf, profile, cyber, recruiter }: Theme) {
  return (
    <Glare enabled={!cyber && !recruiter}>
    <a className="button" href={pdf} download={profile.pdf}>
      <ArrowDownToLine size={18} />
      Download Resume
    </a>
    </Glare>
  )
}
