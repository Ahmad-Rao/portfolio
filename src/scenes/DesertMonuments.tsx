import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '@/hooks/useIsMobile'

interface Pillar {
  x: number
  z: number
  height: number
  radius: number
  tilt: number
}

const PILLARS: Pillar[] = [
  { x: -11, z: -16, height: 5.4, radius: 0.42, tilt: 0.04 },
  { x: -8.6, z: -18, height: 3.2, radius: 0.34, tilt: -0.08 },
  { x: -6.8, z: -15.5, height: 2.1, radius: 0.3, tilt: 0.12 },
  { x: 8.4, z: -17, height: 4.6, radius: 0.4, tilt: -0.05 },
  { x: 11, z: -19, height: 2.8, radius: 0.32, tilt: 0.1 },
  { x: 6.6, z: -20, height: 3.8, radius: 0.36, tilt: 0.03 },
]

const ROCKS = [
  { x: -14, z: -21, scale: 2.4 },
  { x: 14, z: -23, scale: 3.2 },
  { x: 3, z: -24, scale: 2.0 },
  { x: -4, z: -22, scale: 1.6 },
]

/**
 * Ancient sandstone ruins on the horizon - simple low-poly forms, fog-faded.
 * Cheap on mobile because every monument is a handful of low-segment meshes.
 */
export function DesertMonuments() {
  const isMobile = useIsMobile()

  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#3d2e22',
        roughness: 0.92,
        metalness: 0.02,
      }),
    [],
  )

  const pillars = isMobile ? PILLARS.slice(0, 4) : PILLARS
  const rocks = isMobile ? ROCKS.slice(0, 2) : ROCKS

  useEffect(() => () => material.dispose(), [material])

  return (
    <group>
      {pillars.map((pillar) => (
        <mesh
          key={`${pillar.x}-${pillar.z}`}
          position={[pillar.x, -1.6 + pillar.height / 2, pillar.z]}
          rotation={[0, pillar.x * 0.1, pillar.tilt]}
          material={material}
        >
          <cylinderGeometry args={[pillar.radius * 0.8, pillar.radius, pillar.height, 5, 1]} />
        </mesh>
      ))}

      {/* A broken gate: two columns and a crooked lintel */}
      <group position={[0.5, -1.8, -19]}>
        <mesh position={[-1.7, 2.2, 0]} material={material}>
          <boxGeometry args={[0.75, 4.4, 0.75]} />
        </mesh>
        <mesh position={[1.7, 1.9, 0]} rotation={[0, 0, -0.05]} material={material}>
          <boxGeometry args={[0.7, 3.8, 0.7]} />
        </mesh>
        <mesh position={[-0.1, 4.2, 0]} rotation={[0, 0, 0.06]} material={material}>
          <boxGeometry args={[3.6, 0.45, 0.8]} />
        </mesh>
      </group>

      {rocks.map((rock) => (
        <mesh
          key={`${rock.x}-${rock.z}`}
          position={[rock.x, -1.8 + rock.scale * 0.4, rock.z]}
          rotation={[0.2, rock.x * 0.3, 0.1]}
          scale={rock.scale}
          material={material}
        >
          <dodecahedronGeometry args={[0.9, 0]} />
        </mesh>
      ))}
    </group>
  )
}
