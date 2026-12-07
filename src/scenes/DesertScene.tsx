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
      <fog attach="fog" args={['#171513', 6, 34]} />

      <ambientLight intensity={0.3} color="#D8CDB7" />
      <directionalLight position={[-6, 9, 5]} intensity={1.5} color="#F0B85A" />
      <directionalLight position={[4, 3, -6]} intensity={0.5} color="#A84439" />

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
