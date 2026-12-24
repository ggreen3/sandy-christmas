import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

export default function Breath({ children }) {
  const ref = useRef()
  useFrame((state) => {
    if (ref.current) {
      const t = Math.sin(state.clock.elapsedTime * 0.8)
      ref.current.scale.setScalar(1 + t * 0.02)
    }
  })
  return <group ref={ref}>{children}</group>
}
