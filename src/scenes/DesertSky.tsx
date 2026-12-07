import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useIsMobile } from '@/hooks/useIsMobile'

const skyVertexShader = /* glsl */ `
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`

const skyFragmentShader = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uHorizon;

  varying vec3 vWorldPosition;

  void main() {
    float height = clamp(normalize(vWorldPosition).y * 0.5 + 0.5, 0.0, 1.0);
    vec3 color = mix(uHorizon, uTop, smoothstep(0.42, 0.85, height));
    gl_FragColor = vec4(color, 1.0);
  }
`

/** Night-desert sky dome, stars and a low golden moon. */
export function DesertSky() {
  const isMobile = useIsMobile()

  const skyUniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color('#171513') },
      uHorizon: { value: new THREE.Color('#3a211d') },
    }),
    [],
  )

  const stars = useMemo(() => {
    const count = isMobile ? 220 : 620
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      const radius = 26 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI * 0.38
      positions[i * 3] = Math.cos(theta) * Math.sin(phi + 0.25) * radius
      positions[i * 3 + 1] = Math.cos(phi) * radius * 0.6 + 3
      positions[i * 3 + 2] = Math.sin(theta) * Math.sin(phi + 0.25) * radius
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [isMobile])

  useEffect(() => () => stars.dispose(), [stars])

  return (
    <group>
      <mesh>
        <sphereGeometry args={[70, 24, 24]} />
        <shaderMaterial
          uniforms={skyUniforms}
          vertexShader={skyVertexShader}
          fragmentShader={skyFragmentShader}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      <points geometry={stars}>
        <pointsMaterial
          color="#D8CDB7"
          size={0.09}
          sizeAttenuation
          transparent
          opacity={0.55}
          depthWrite={false}
          fog={false}
        />
      </points>

      <mesh position={[9, 9, -30]}>
        <circleGeometry args={[2.3, 48]} />
        <meshBasicMaterial color="#E8C27A" transparent opacity={0.55} fog={false} />
      </mesh>
      <mesh position={[9, 9, -30.2]}>
        <circleGeometry args={[4.6, 48]} />
        <meshBasicMaterial
          color="#D7A84C"
          transparent
          opacity={0.1}
          fog={false}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  )
}
