import { Canvas } from '@react-three/fiber'
import { DesertScene } from './DesertScene'

/**
 * The WebGL canvas. Loaded lazily from the hero so the 3D bundle never blocks
 * the first paint, and kept isolated so it can be unmounted cleanly.
 */
export default function DesertCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 2.3, 8], fov: 55, near: 0.1, far: 80 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => gl.setClearColor('#171513', 1)}
      performance={{ min: 0.5 }}
      aria-label="Animated 3D desert with drifting sand and a golden sphere of sage energy"
      role="img"
    >
      <DesertScene />
    </Canvas>
  )
}
