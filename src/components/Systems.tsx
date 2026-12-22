import { Canvas, useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as T from 'three'
interface Diagram {
  cyber: boolean
  selected: number
  select: (index: number) => void
  count: number
}
function Instrument({ cyber, selected, select, count }: Diagram) {
  const rotor = useRef<T.Group>(null)
  const shield = useMemo(() => {
    const path = new T.Shape()
    path.moveTo(0, 0.55)
    path.lineTo(0.45, 0.38)
    path.quadraticCurveTo(0.45, -0.3, 0, -0.58)
    path.quadraticCurveTo(-0.45, -0.3, -0.45, 0.38)
    path.closePath()
    return path
  }, [])
  const accent = cyber ? '#10b981' : '#e12a3d'
  const metal = cyber ? '#b8c2c5' : '#d4af37'
  const nodes = Array.from({ length: count }, (_, i) => {
    const angle = (i * 2 * Math.PI) / count
    return new T.Vector3(Math.sin(angle) * 1.66, Math.cos(angle) * 1.4, 0.45)
  })
  useFrame(({ clock }, dt) => {
    rotor.current!.rotation.y += Math.min(dt, 0.04) * 0.27
    rotor.current!.position.y = 0.055 * Math.sin(clock.elapsedTime * 1.5)
  })
  return (
    <>
      <ambientLight intensity={1.6} />
      <directionalLight position={[1, 4, 2]} intensity={3} />
      <gridHelper args={[9, 18, metal, accent]} position={[0, -1.55, 0]} />
      <group ref={rotor}>
        {cyber ? (
          <mesh>
            <sphereGeometry args={[1, 22, 14]} />
            <meshBasicMaterial
              wireframe
              color={accent}
              transparent
              opacity={0.32}
            />
          </mesh>
        ) : (
          [0, 1, 2].map((i) => (
            <mesh key={i} rotation={[0.38 + i, 0.4 * i, 0.25]}>
              <torusGeometry args={[0.85 + i * 0.14, 0.025, 6, 64]} />
              <meshStandardMaterial color={metal} metalness={0.6} />
            </mesh>
          ))
        )}
        <points>
          <icosahedronGeometry args={[1.16, 3]} />
          <pointsMaterial size={0.024} color={metal} />
        </points>
      </group>
      <mesh position-z={cyber ? 1.01 : 0}>
        {cyber ? (
          <extrudeGeometry
            args={[
              shield,
              { depth: 0.06, bevelThickness: 0.035, bevelSize: 0.03 },
            ]}
          />
        ) : (
          <octahedronGeometry args={[0.62]} />
        )}
        <meshStandardMaterial
          color={accent}
          metalness={0.48}
          roughness={0.26}
        />
      </mesh>
      {nodes.map((pos, i) => (
        <group key={i}>
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([0, 0, 0, ...pos]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color={selected === i ? metal : accent} />
          </lineSegments>
          <mesh position={pos} onClick={() => select(i)}>
            <icosahedronGeometry args={[selected === i ? 0.19 : 0.125, 1]} />
            <meshBasicMaterial color={selected === i ? metal : accent} />
          </mesh>
          {cyber &&
            [0, 1, 2].map((j) => (
              <mesh key={j} position={[pos.x, pos.y - 0.26 - j * 0.1, pos.z]}>
                <boxGeometry args={[0.38, 0.065, 0.18]} />
                <meshStandardMaterial color={metal} />
              </mesh>
            ))}
        </group>
      ))}
    </>
  )
}
export default function Systems(props: Diagram) {
  return (
    <Canvas dpr={1} camera={{ position: [0, 0.45, 5], fov: 51 }}>
      <Instrument {...props} />
    </Canvas>
  )
}
