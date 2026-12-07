import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColor;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - clamp(dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 2.2);
    float pulse = 0.75 + 0.25 * sin(uTime * 1.8);
    vec3 color = uColor * (0.7 + fresnel * 2.2) * pulse;
    float alpha = 0.16 + fresnel * 0.85;
    gl_FragColor = vec4(color, alpha);
  }
`

function OrbitDust() {
  const points = useRef<THREE.Points>(null)

  const geometry = useMemo(() => {
    const count = 160
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = 1.5 + Math.random() * 1.6
      positions[i * 3] = Math.cos(angle) * radius
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2.2
      positions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    if (points.current) points.current.rotation.y += delta * 0.18
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        color="#F0B85A"
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export function SageEnergy({ position }: { position: [number, number, number] }) {
  const mesh = useRef<THREE.Mesh>(null)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#F0B85A') },
    }),
    [],
  )

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    if (mesh.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 1.2) * 0.06
      mesh.current.scale.setScalar(scale)
    }
  })

  return (
    <group position={position}>
      <mesh ref={mesh}>
        <sphereGeometry args={[1.1, 48, 48]} />
        <shaderMaterial
          uniforms={uniforms}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <pointLight intensity={24} distance={13} decay={2} color="#F0B85A" />
      <OrbitDust />
    </group>
  )
}
