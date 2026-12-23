import { Name } from '../components/Name'
import { lazy, Suspense, useRef, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ArrowDown, MousePointer2, Mouse } from 'lucide-react'
import { Boundary, Socials, Download } from '../components/Common'
import { Dial } from '../components/Dial'
import type { Theme } from '../themes/useTheme'
import { useVisible } from '../hooks/useVisible'
import { webgl } from '../utils/webgl'
import { AtmosphericEffect, Glare, MaskTransition, ThemeText } from '../components/reactbits/Effects'
const Helmet = lazy(() => import('../components/Helmet'))
function Portrait({ cyber, mode, recruiter }: Theme) {
  const { ref, visible } = useVisible()
  const [failed, setFailed] = useState(!webgl())
  const [ready, setReady] = useState(false)
  const live = !failed && !recruiter
  return (
    <div ref={ref} className="portrait">
      <Dial />
      <div
        className="mask"
        role="img"
        aria-label={
          cyber
            ? 'Silver mask with emerald optics'
            : 'Crimson and gold engineering helmet'
        }
      >
        {(!live || !ready) && (
          <img className="poster" src={'/' + mode + '.webp'} alt="" />
        )}
        {live && (
          <Boundary fail={() => setFailed(true)}>
            <Suspense fallback={null}>
              <Helmet
                cyber={cyber}
                active={visible}
                fail={() => setFailed(true)}
                ready={() => setReady(true)}
              />
            </Suspense>
          </Boundary>
        )}
      </div>
      <MaskTransition cyber={cyber} quiet={recruiter} />
      {live && (
        <div className="hint micro">
          <MousePointer2 size={14} />
          {ready ? (
            <>
              <span>Hover to reveal</span>
              <span>Touch to reveal</span>
            </>
          ) : (
            'Loading model'
          )}
        </div>
      )}
    </div>
  )
}
export function Hero(theme: Theme) {
  const { profile, recruiter } = theme
  const root = useRef<HTMLElement>(null)
  const timeline = useRef<gsap.core.Tween | null>(null)
  useLayoutEffect(() => {
    if (recruiter || matchMedia('(prefers-reduced-motion:reduce)').matches)
      return
    const ctx = gsap.context(() => {
      timeline.current = gsap.from('.intro > *, .portrait', {
        opacity: 0,
        y: 15,
        duration: 0.48,
        stagger: 0.045,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      })
    }, root)
    const skip = () => timeline.current?.progress(1)
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      ctx.revert()
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [])
  return (
    <section id="home" ref={root}>
      <div className="atmosphere" aria-hidden />
      {!theme.cyber && <AtmosphericEffect cyber={false} quiet={recruiter} />}
      <div className="wrap stage">
        <div className="intro">
          <div className="role micro"><ThemeText text={profile.role} cyber={theme.cyber} quiet={recruiter} /></div>
          <Name />
          <p className="tag">
            I build systems. <em>I secure them.</em>
          </p>
          <p className="summary">{profile.intro}</p>
          <div className="actions flex flex-wrap gap-4">
            <Glare enabled={!theme.cyber && !recruiter}><a className="button primary" href="#projects">
              Explore My Work <ArrowDown size={18} />
            </a></Glare>
            <Download {...theme} />
          </div>
          <Socials />
        </div>
        <Portrait key={String(recruiter)} {...theme} />
        <a className="scroll micro" href="#about">
          <Mouse size={19} />
          Scroll to explore
        </a>
      </div>
    </section>
  )
}
