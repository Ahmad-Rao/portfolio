import { Canvas } from '@react-three/fiber'
import { DesertScene } from './DesertScene'

interface DesertCanvasProps {
  reducedMotion?: boolean
}

/**
 * The WebGL canvas. Loaded lazily from the hero so the 3D bundle never blocks
 * the first paint, and kept isolated so it can be unmounted cleanly.
 * Reduced motion freezes the scene (demand frameloop) instead of removing it.
 */
export default function DesertCanvas({ reducedMotion = false }: DesertCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 2.3, 8], fov: 55, near: 0.1, far: 80 }}
      dpr={[1, 1.75]}
      frameloop={reducedMotion ? 'demand' : 'always'}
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
