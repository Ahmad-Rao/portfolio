import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useIsMobile } from '@/hooks/useIsMobile'

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uPixelRatio;

  attribute float aScale;
  attribute float aSpeed;
  attribute vec3 aColor;

  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vec3 pos = position;
    float t = uTime * aSpeed;

    pos.x += sin(t * 0.6 + position.z * 2.0) * 1.6;
    pos.y += cos(t * 0.4 + position.x * 0.8) * 0.7;
    pos.z += sin(t * 0.3 + position.y * 1.4) * 1.1;

    pos.x += uMouse.x * (1.2 + position.y * 0.12);
    pos.y += uMouse.y * (0.6 + position.z * 0.08);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = aScale * uPixelRatio * (26.0 / max(-mvPosition.z, 0.1));

    vColor = aColor;
    vOpacity = smoothstep(-2.5, 2.5, pos.y) * 0.75 + 0.25;
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vOpacity;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    float alpha = smoothstep(0.5, 0.05, d);
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(vColor, alpha * vOpacity * 0.8);
  }
`

/** Thousands of GPU-driven sand grains split between crimson dust and golden sage sparks. */
export function SandParticles() {
  const isMobile = useIsMobile()
  const count = isMobile ? 380 : 1200
  const { pointer } = useThree()

  const { geometry, uniforms } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const scales = new Float32Array(count)
    const speeds = new Float32Array(count)
    const colors = new Float32Array(count * 3)

    const crimson = new THREE.Color('#A84439')
    const gold = new THREE.Color('#D7A84C')

    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 26
      positions[i * 3 + 1] = Math.random() * 7 - 1
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22 - 4

      scales[i] = Math.random() * 1.4 + 0.3
      speeds[i] = Math.random() * 0.8 + 0.25

      const color = Math.random() > 0.62 ? gold : crimson
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1))
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speeds, 1))
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3))

    const shaderUniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2() },
      uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
    }

    return { geometry: geo, uniforms: shaderUniforms }
  }, [count])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime
    uniforms.uMouse.value.lerp(pointer, 0.05)
  })

  return (
    <points geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}
