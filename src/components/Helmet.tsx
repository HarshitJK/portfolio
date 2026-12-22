import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useFBO, useGLTF } from '@react-three/drei'
import { Suspense, useEffect, useMemo, useRef } from 'react'
import * as T from 'three'
import { vertexShader, fragmentShader } from '../shaders/lens'
import { studio, softboxes } from '../models/studio'
import iron from '../models/ironman_mask.glb?url'
import doom from '../models/doom_mask.glb?url'

interface Props {
  cyber: boolean
  active: boolean
  ready: () => void
  fail: () => void
}
function Passes({ cyber, ready, active, fail }: Props) {
  const { gl, camera, invalidate, size } = useThree()
  const [sd, cs] = useGLTF([iron, doom], false, false)
  const env = useMemo(() => softboxes(gl), [gl])
  useEffect(() => () => env.dispose(), [env])
  const stages = useMemo(
    () => [
      studio(sd.scene, false, env.texture),
      studio(cs.scene, true, env.texture),
    ],
    [sd, cs, env],
  )
  const samples = matchMedia('(pointer:coarse)').matches ? 0 : 2
  const first = useFBO({ samples }),
    second = useFBO({ samples })
  const pointer = useRef({ x: 0.5, y: 0.5, on: false })
  const initial = useRef(true)
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const cache = useRef<string[]>([])
  const uniforms = useMemo(
    () => ({
      iron: { value: first.texture },
      doom: { value: second.texture },
      resolution: { value: new T.Vector2() },
      cursor: { value: new T.Vector2(0.5, 0.5) },
      radius: { value: 0 },
      mode: { value: 0 },
    }),
    [first, second],
  )
  useEffect(() => {
    const el = gl.domElement.closest<HTMLElement>('.mask')!
    function move(e: PointerEvent) {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width,
        y = 1 - (e.clientY - r.top) / r.height
      pointer.current = {
        x,
        y,
        on: Math.hypot((x - 0.5) * 1.22, y - 0.5) < 0.4,
      }
      invalidate()
    }
    function end() {
      pointer.current.on = false
      invalidate()
    }
    function up(e: PointerEvent) {
      if (e.pointerType !== 'mouse') end()
    }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerdown', move)
    el.addEventListener('pointerleave', end)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', end)
    return () => {
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerdown', move)
      el.removeEventListener('pointerleave', end)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', end)
    }
  }, [gl, invalidate])
  useEffect(() => {
    if (!active) return
    const frame = requestAnimationFrame(() => invalidate())
    return () => cancelAnimationFrame(frame)
  }, [active, cyber, invalidate])
  useEffect(() => {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', fail)
    return () => canvas.removeEventListener('webglcontextlost', fail)
  }, [gl, fail])
  useFrame((state, delta) => {
    const p = pointer.current,
      u = uniforms
    const step = Math.min(delta, 0.18)
    let animating = false
    function ease(now: number, goal: number) {
      if (reduced) return goal
      const next = T.MathUtils.damp(now, goal, 14, step)
      if (Math.abs(next - goal) < 0.0006) return goal
      animating = true
      return next
    }
    u.resolution.value.set(size.width, size.height)
    if (p.on) u.cursor.value.set(p.x, p.y)
    u.radius.value = ease(u.radius.value, p.on ? 0.168 : 0)
    u.mode.value = initial.current
      ? Number(cyber)
      : ease(u.mode.value, Number(cyber))
    const rot = stages[0].mount.rotation
    const x =
      initial.current || reduced
        ? 0.063
        : ease(rot.x, 0.063 + (p.on ? (0.5 - p.y) * 0.19 : 0))
    const y =
      initial.current || reduced
        ? -0.31
        : ease(rot.y, -0.31 + (p.on ? (p.x - 0.5) * 0.31 : 0))
    stages.forEach(({ scene, mount }, i) => {
      mount.rotation.set(x, y, -0.018)
      if (u.radius.value === 0 && u.mode.value === 1 - i) return
      // Reuse the two textures while only the blend radius or mode changes.
      const key = [
        x,
        y,
        first.width,
        first.height,
        size.width,
        size.height,
      ].join('/')
      if (cache.current[i] === key) return
      cache.current[i] = key
      gl.setRenderTarget(i ? second : first)
      gl.render(scene, camera)
    })
    gl.setRenderTarget(null)
    gl.render(state.scene, state.camera)
    if (initial.current) {
      initial.current = false
      ready()
    }
    if (animating) invalidate()
  }, 1)
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial {...{ uniforms, vertexShader, fragmentShader }} />
    </mesh>
  )
}

export default function Helmet(props: Props) {
  return (
    <Canvas
      frameloop={props.active ? 'demand' : 'never'}
      dpr={[1, matchMedia('(pointer:coarse)').matches ? 1 : 1.6]}
      camera={{ position: [0, 0, 2.85], fov: 29, near: 0.1, far: 10 }}
      gl={{
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
        powerPreference: 'high-performance',
      }}
    >
      <Suspense fallback={null}>
        <Passes {...props} />
      </Suspense>
    </Canvas>
  )
}
