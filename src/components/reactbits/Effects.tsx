import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useVisible } from '../../hooks/useVisible'
import { webgl } from '../../utils/webgl'
import DecryptedText from './DecryptedText'
import ShinyText from './ShinyText'
import GlareHover from './GlareHover'
import PixelTransition from './PixelTransition'

const Aurora = lazy(() => import('./Aurora'))
const DotGrid = lazy(() => import('./DotGrid'))
const ElectricBorder = lazy(() => import('./ElectricBorder'))
const HoloCard = lazy(() => import('./HoloCard'))

export function ThemeText({ text, cyber, quiet = false }: { text: string; cyber: boolean; quiet?: boolean }) {
  const reduced = useReducedMotion()
  if (quiet || reduced) return <>{text}</>
  return cyber ? <DecryptedText key={text} text={text} animateOn="view" speed={35} sequential revealDirection="start" encryptedClassName="decode-glyph" /> : <ShinyText text={text} color="#d4af37" shineColor="#fff3c6" speed={2.5} delay={4} />
}

export function Glare({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  if (!enabled) return <>{children}</>
  return <GlareHover width="auto" height="auto" background="transparent" borderColor="transparent" borderRadius="7px" glareColor="#ffda85" glareOpacity={0.24} className="glare-control">{children}</GlareHover>
}

export function MaskTransition({ cyber, quiet }: { cyber: boolean; quiet: boolean }) {
  const reduced = useReducedMotion()
  if (quiet || reduced) return null
  return <div className="mask-transition" aria-hidden="true" inert><PixelTransition firstContent={null} secondContent={null} active={cyber} gridSize={22} pixelColor={cyber ? '#14694e' : '#951c2e'} pattern="dither" pixelAnimation="fade" animationStepDuration={0.32} aspectRatio="1" className="mask-pixels" /></div>
}

// Background GPU effects are mounted only while visible on capable desktops.
function useDesktopEffects(quiet: boolean) {
  const reduced = useReducedMotion()
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const media = matchMedia('(min-width: 1024px) and (pointer: fine)')
    const update = () => setDesktop(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  return desktop && !quiet && !reduced && webgl()
}

export function AtmosphericEffect({ cyber, quiet }: { cyber: boolean; quiet: boolean }) {
  const enabled = useDesktopEffects(quiet)
  const { ref, visible } = useVisible(enabled)
  return <div className={cyber ? 'reactbits-grid' : 'reactbits-aurora'} ref={ref} aria-hidden="true">
    {enabled && visible && <Suspense fallback={null}>{cyber ? <DotGrid dotSize={2} gap={30} baseColor="#144d38" activeColor="#4ce6ae" /> : <Aurora colorStops={['#641018', '#a33527', '#ae8a36']} amplitude={0.65} brightness={0.6} opacity={0.45} dpr={0.65} speed={0.3} layers={1} />}</Suspense>}
  </div>
}

export function ElectricProject({ children, enabled }: { children: ReactNode; enabled: boolean }) {
  const available = useDesktopEffects(!enabled)
  const { ref, visible } = useVisible(available)
  return <div ref={ref} className="electric-project">{children}{available && visible && <Suspense fallback={null}><ElectricBorder color="#32dca0" speed={0.35} chaos={0.45} thickness={1} intensity={0.55} borderRadius={10} offset={-4} arcs={0} className="electric-overlay" /></Suspense>}</div>
}

export function HolographicAccent({ cyber, quiet }: { cyber: boolean; quiet: boolean }) {
  const enabled = useDesktopEffects(quiet)
  const { ref, visible } = useVisible(enabled)
  return <div className="holo-accent" ref={ref} aria-hidden="true">{enabled && visible && <Suspense fallback={null}><HoloCard image="/dust.webp" preset={cyber ? 'shards' : 'gold'} foilColor={cyber ? '#3ce6a8' : '#d4af37'} intensity={0.55} idle={false} width={420} radius={9} shadow={false} /></Suspense>}</div>
}
