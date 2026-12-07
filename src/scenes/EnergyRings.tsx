import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

/** Three thin golden rings orbiting the sage sphere. */
export function EnergyRings({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.12
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.25
  })

  return (
    <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={group} position={position}>
      {[1.5, 2.0, 2.55].map((radius, index) => (
        <mesh key={radius} rotation={[Math.PI / 2 + index * 0.35, index * 0.6, index * 0.4]}>
          <torusGeometry args={[radius, 0.012, 8, 128]} />
          <meshBasicMaterial
            color="#D7A84C"
            transparent
            opacity={0.65 - index * 0.12}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
      </group>
    </Float>
  )
}
