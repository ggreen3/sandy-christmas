import { useMemo, useRef } from 'react'
import { Points } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'

export default function Fireflies({ count = 120 }) {
  const pointsRef = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = Math.random() * 12
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= delta * 0.02
      if (positions[i * 3 + 1] < 0) positions[i * 3 + 1] = 12
    }
    if (pointsRef.current) {
      const geometry = pointsRef.current.geometry
      const attr = geometry.attributes.position
      attr.needsUpdate = true
      attr.array.set(positions)
    }
  })

  return (
    <Points ref={pointsRef} positions={positions}>
      <pointsMaterial color="#ffe9a8" size={0.15} transparent opacity={0.9} sizeAttenuation depthWrite={false} />
    </Points>
  )
}
