import { useRef } from 'react';
import { Box, Html } from '@react-three/drei';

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
      <Box
        args={['4', '4', '0.5']}
        color='#444'
        position={[0, 0, 0]}
        receiveShadow
      />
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
