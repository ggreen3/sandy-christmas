import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Billboard, Html } from '@react-three/drei';
import * as THREE from 'three';
import Fireflies from '../Fireflies';
import Breath from '../Breath';

const WARM = '#ffd89b';
const ROSE = '#e9a6b5';
const RED = '#b84a5a';
const GOLD = '#d9b66f';
const WOOD = '#7a5a44';
const CREAM = '#f3eadf';

function Frame({ position, rotation = [0, 0, 0], size = [1.2, 0.9], color = '#2a2430', label, image }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <boxGeometry args={[size[0] + 0.14, size[1] + 0.14, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0.045]}>
        <planeGeometry args={[size[0], size[1]]} />
        <meshStandardMaterial color={image ? '#ffffff' : '#d8cfc4'} roughness={0.8} />
      </mesh>
      {label && (
        <Text position={[0, -size[1] / 2 - 0.18, 0.06]} fontSize={0.12} color={WARM} anchorX="center" anchorY="middle" maxWidth={size[0]}>
          {label}
        </Text>
      )}
    </group>
  );
}

function FairyLights({ count = 28, radius = 2.2, y = 1.2, z = -2.2 }) {
  const colors = ['#ffd89b', '#ffb3c7', '#ffd2a6', '#fff1c9', '#ff9fb0'];
  const pts = useMemo(() => Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1);
    const x = -radius + t * radius * 2;
    const dip = Math.sin(t * Math.PI * 4) * 0.18;
    return { pos: [x, y + dip, z], color: colors[i % colors.length], phase: i * 0.7 };
  }), [count, radius, y, z]);
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.children.forEach((m, i) => {
      const s = 0.7 + 0.3 * (Math.sin(state.clock.elapsedTime * 2.2 + pts[i].phase) * 0.5 + 0.5);
      m.material.emissiveIntensity = 1.2 * s;
    });
  });
  return (
    <group ref={ref}>
      {pts.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshStandardMaterial color={p.color} emissive={p.color} emissiveIntensity={1.2} />
        </mesh>
      ))}
    </group>
  );
}

function Tree() {
  return (
    <Breath amount={0.01}>
      <group position={[2.2, -31.2, -1.4]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.7, 8]} />
          <meshStandardMaterial color="#5b3a29" />
        </mesh>
        <mesh position={[0, 1.0, 0]}>
          <coneGeometry args={[0.85, 1.3, 9]} />
          <meshStandardMaterial color="#1f5a3a" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.7, 0]}>
          <coneGeometry args={[0.65, 1.1, 9]} />
          <meshStandardMaterial color="#246646" roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.3, 0]}>
          <coneGeometry args={[0.45, 0.9, 9]} />
          <meshStandardMaterial color="#2a7552" roughness={0.85} />
        </mesh>
        <mesh position={[0, 2.85, 0]}>
          <sphereGeometry args={[0.12, 10, 10]} />
          <meshStandardMaterial color={GOLD} emissive={GOLD} emissiveIntensity={1.6} />
        </mesh>
        <pointLight position={[0, 1.6, 0.6]} color={WARM} intensity={0.8} distance={6} />
        {[[0.4,1.2,0.45,RED],[-0.35,1.5,0.4,GOLD],[0.25,1.9,0.25,ROSE],[-0.15,0.9,0.75,ROSE],[0.1,2.2,0.2,'#cfe8ff']].map((o,i)=>(
          <mesh key={i} position={[o[0],o[1],o[2]]}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshStandardMaterial color={o[3]} emissive={o[3]} emissiveIntensity={0.8} />
          </mesh>
        ))}
      </group>
    </Breath>
  );
}

function Bed() {
  return (
    <group position={[-1.8, -31.2, -1.1]}>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[2.2, 0.35, 3.2]} />
        <meshStandardMaterial color={WOOD} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.48, 0]}>
        <boxGeometry args={[2.0, 0.28, 2.9]} />
        <meshStandardMaterial color={CREAM} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.68, -1.0]}>
        <boxGeometry args={[1.7, 0.18, 0.7]} />
        <meshStandardMaterial color="#e7d7f2" roughness={0.9} />
      </mesh>
      <mesh position={[-0.45, 0.7, -1.05]}>
        <boxGeometry args={[0.55, 0.12, 0.45]} />
        <meshStandardMaterial color={ROSE} roughness={0.9} />
      </mesh>
      <mesh position={[0.45, 0.7, -1.05]}>
        <boxGeometry args={[0.55, 0.12, 0.45]} />
        <meshStandardMaterial color="#fff6f2" roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.0, -1.55]}>
        <boxGeometry args={[2.2, 1.2, 0.15]} />
        <meshStandardMaterial color="#6f5443" roughness={0.85} />
      </mesh>
    </group>
  );
}

function Desk() {
  return (
    <group position={[1.6, -31.2, 1.8]}>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[2.0, 0.08, 0.9]} />
        <meshStandardMaterial color={WOOD} roughness={0.75} />
      </mesh>
      {[[-0.9,-0.35,-0.35],[0.9,-0.35,-0.35],[-0.9,-0.35,0.35],[0.9,-0.35,0.35]].map((p,i)=>(
        <mesh key={i} position={[p[0],0.25,p[2]]}>
          <boxGeometry args={[0.08, 0.55, 0.08]} />
          <meshStandardMaterial color="#5f4638" />
        </mesh>
      ))}
      <mesh position={[-0.2, 0.75, -0.05]}>
        <boxGeometry args={[0.7, 0.42, 0.05]} />
        <meshStandardMaterial color="#2d2a32" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[-0.2, 0.75, -0.02]}>
        <planeGeometry args={[0.62, 0.34]} />
        <meshStandardMaterial color="#6ea8c9" emissive="#6ea8c9" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0.55, 0.65, 0.1]}>
        <cylinderGeometry args={[0.12, 0.14, 0.16, 12]} />
        <meshStandardMaterial color="#d9b7a0" />
      </mesh>
      <pointLight position={[0.55, 1.0, 0.2]} color={WARM} intensity={0.4} distance={3} />
    </group>
  );
}

function Rug() {
  return (
    <mesh position={[0, -31.18, 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[1.6, 40]} />
      <meshStandardMaterial color="#b97886" roughness={0.95} />
    </mesh>
  );
}

function WindowWall() {
  return (
    <group position={[0, -29.4, -2.95]}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.6, 0.1]} />
        <meshStandardMaterial color="#4a3a35" />
      </mesh>
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[2.0, 1.4]} />
        <meshStandardMaterial color="#0b1833" emissive="#1a2f5a" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[0.06, 1.4, 0.02]} />
        <meshStandardMaterial color="#4a3a35" />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <boxGeometry args={[2.0, 0.06, 0.02]} />
        <meshStandardMaterial color="#4a3a35" />
      </mesh>
      {[[ -0.5,0.3], [0.4,-0.2], [0.7,0.4], [-0.7,-0.3], [0.1,0.1]].map((p,i)=>(
        <mesh key={i} position={[p[0], p[1], 0.09]}>
          <circleGeometry args={[0.02, 6]} />
          <meshBasicMaterial color="#fff7df" />
        </mesh>
      ))}
    </group>
  );
}

export default function GalleryRoom() {
  return (
    <group>
      {/* floor */}
      <mesh position={[0, -31.2, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#8b6b58" roughness={0.9} />
      </mesh>
      {/* back wall */}
      <mesh position={[0, -29.2, -3]}>
        <boxGeometry args={[8, 4.2, 0.2]} />
        <meshStandardMaterial color="#f1e6d8" roughness={0.95} />
      </mesh>
      {/* left wall */}
      <mesh position={[-4, -29.2, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4.2, 0.2]} />
        <meshStandardMaterial color="#efe2d4" roughness={0.95} />
      </mesh>
      {/* right wall */}
      <mesh position={[4, -29.2, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <boxGeometry args={[8, 4.2, 0.2]} />
        <meshStandardMaterial color="#efe2d4" roughness={0.95} />
      </mesh>
      {/* ceiling */}
      <mesh position={[0, -27.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial color="#fbf6ef" roughness={1} />
      </mesh>

      <WindowWall />
      <FairyLights count={30} radius={3.2} y={-27.9} z={-2.85} />
      <Rug />
      <Bed />
      <Desk />
      <Tree />

      {/* frames / gallery wall */}
      <Frame position={[-3.88, -29.1, -0.8]} rotation={[0, Math.PI / 2, 0]} size={[1.1, 1.4]} color="#5b3f33" label="Sandy" />
      <Frame position={[-3.88, -29.1, 1.2]} rotation={[0, Math.PI / 2, 0]} size={[1.0, 0.75]} color="#6a4b3e" label="Us" />
      <Frame position={[1.2, -29.0, -2.88]} rotation={[0, 0, 0]} size={[1.4, 0.9]} color="#5b3f33" label="My lil Lana" />
      <Frame position={[-1.6, -28.8, -2.88]} rotation={[0, 0, 0]} size={[0.9, 0.9]} color="#6a4b3e" label="Merry Christmas" />

      {/* bedside lamp glow */}
      <mesh position={[-2.8, -30.2, -2.2]}>
        <cylinderGeometry args={[0.16, 0.22, 0.28, 12]} />
        <meshStandardMaterial color={CREAM} emissive={WARM} emissiveIntensity={0.6} />
      </mesh>
      <pointLight position={[-2.8, -29.9, -2.0]} color={WARM} intensity={1.1} distance={7} />
      <pointLight position={[0, -28.2, 1.5]} color="#ffe6c7" intensity={0.7} distance={10} />

      <Breath amount={0.01}>
        <Billboard position={[0, -28.0, -1.5]}>
          <Text fontSize={0.32} color={WARM} anchorX="center" anchorY="middle">
            Sandy's Christmas Room
          </Text>
        </Billboard>
      </Breath>

      <Fireflies count={18} />
      <Html
        style={{ position: 'absolute', top: 20, left: 20, color: '#fff', background: 'rgba(0,0,0,0.45)', padding: '8px 12px', borderRadius: '6px', fontFamily: 'Inter, sans-serif', pointerEvents: 'none' }}
        prepend
      >
        Art Gallery - Sandy's Room
      </Html>
    </group>
  );
}
