import { Box, Html, Stars, SpotLight } from '@react-three/drei';
import Fireflies from '../Fireflies';
import Breath from '../Breath';

export default function GalleryRoom({ controlsRef }) {
  return (
    <group>
      {/* Dark room background */}
      <Box
        args={['20', '20', '5']}
        color='#111'
        position={[-10, -10, -3]}
        scale={1}
        receiveShadow
      />
      {/* Central platform for Sandy avatar */}
      <Breath>
        <Box
          args={['4', '4', '0.5']}
          color='#444'
          position={[0, 0, 0]}
          receiveShadow
        />
      </Breath>
      {/* Floating particles */}
      <Fireflies />
      {/* Starfield backdrop */}
      <Stars radius={20} depth={10} count={1000} factor={3} saturation={0} fade />
      {/* Spotlight above platform */}
      <SpotLight position={[0, 5, 0]} angle={Math.PI / 4} penumbra={1} intensity={30} color="#ffd89b" />
      {/* Instruction text (HTML overlay inside Canvas) */}
      <Html
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          color: '#fff',
          background: 'rgba(0,0,0,0.6)',
          padding: '8px 12px',
          borderRadius: '4px',
          fontFamily: 'Inter, sans-serif',
          pointerEvents: 'auto',
        }}
      >
        Art Gallery – Sandy
      </Html>
    </group>
  );
}
