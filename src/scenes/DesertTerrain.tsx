import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '@/hooks/useIsMobile'

/** Layered sine dunes - cheap, seamless and stable across devices. */
function duneHeight(x: number, z: number): number {
  return (
    Math.sin(x * 0.22) * Math.cos(z * 0.18) * 1.4 +
    Math.sin((x + z) * 0.11) * 2.2 +
    Math.sin(z * 0.55 + x * 0.1) * 0.25
  )
}

export function DesertTerrain() {
  const isMobile = useIsMobile()

  const geometry = useMemo(() => {
    const segments = isMobile ? 48 : 110
    const geo = new THREE.PlaneGeometry(80, 80, segments, segments)
    geo.rotateX(-Math.PI / 2)

    const position = geo.attributes.position as THREE.BufferAttribute
    const colors: number[] = []

    const low = new THREE.Color('#403022')
    const sand = new THREE.Color('#C18C48')
    const crimson = new THREE.Color('#762A2B')
    const color = new THREE.Color()

    for (let i = 0; i < position.count; i += 1) {
      const x = position.getX(i)
      const z = position.getZ(i)
      const height = duneHeight(x, z)
      position.setY(i, height)

      const t = THREE.MathUtils.clamp((height + 2) / 5, 0, 1)
      color.copy(low).lerp(sand, t * 0.55).lerp(crimson, Math.max(0, 0.35 - t) * 0.9)
      colors.push(color.r, color.g, color.b)
    }

    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    return geo
  }, [isMobile])

  useEffect(() => () => geometry.dispose(), [geometry])

  return (
    <mesh geometry={geometry} position={[0, -2, -10]}>
      <meshStandardMaterial vertexColors roughness={0.95} metalness={0.05} />
    </mesh>
  )
}
