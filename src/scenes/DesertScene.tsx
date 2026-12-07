import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { DesertTerrain } from './DesertTerrain'
import { DesertMonuments } from './DesertMonuments'
import { DesertSky } from './DesertSky'
import { SandParticles } from './SandParticles'
import { SageEnergy } from './SageEnergy'
import { EnergyRings } from './EnergyRings'

/** Subtle mouse parallax plus an idle drift - the camera breathes, it never snaps. */
function CameraRig() {
  const { camera, pointer } = useThree()

  useFrame((state, delta) => {
    const step = Math.min(delta, 0.1)
    const time = state.clock.elapsedTime
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      pointer.x * 0.9 + Math.sin(time * 0.12) * 0.25,
      2.5,
      step,
    )
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      2.3 + pointer.y * 0.4 + Math.cos(time * 0.09) * 0.12,
      2.5,
      step,
    )
    camera.lookAt(0, 1.3, -3)
  })

  return null
}

export function DesertScene() {
  return (
    <>
      <color attach="background" args={['#171513']} />
      <fog attach="fog" args={['#171513', 9, 42]} />

      <ambientLight intensity={0.45} color="#D8CDB7" />
      <directionalLight position={[-6, 9, 5]} intensity={2.4} color="#F0B85A" />
      <directionalLight position={[5, 4, -7]} intensity={0.9} color="#A84439" />
      <directionalLight position={[0, 2, 6]} intensity={0.35} color="#D8CDB7" />

      <CameraRig />
      <DesertSky />
      <DesertTerrain />
      <DesertMonuments />
      <SandParticles />
      <SageEnergy position={[0.4, 2.5, -2]} />
      <EnergyRings position={[0.4, 2.5, -2]} />
    </>
  )
}
