import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Billboard } from '@react-three/drei';
import * as THREE from 'three';
import { memories, relationship, storeInfo } from '../data/content';
import { STAGES } from '../hooks/useExperienceState';
import Breath from '../Breath';

const SNOW = '#f5f1ed';
const WARM = '#ffd89b';
const GOLD = '#d9b66f';
const ROSE = '#e9a6b5';
const RED = '#9f334b';
const PINE = '#1e4d3b';

function GlowDot({ position, color = WARM, size = 0.14 }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.0} />
    </mesh>
  );
}

function MemoryTree({ onSelect }) {
  const items = useMemo(() => memories.filter((m) => m.landmark === 'tree'), []);
  const ornaments = useMemo(() => {
    const palette = [GOLD, ROSE, RED, WARM, '#c9e4ff'];
    return items.map((m, i) => {
      const angle = (i / Math.max(items.length, 1)) * Math.PI * 2 + 0.4;
      const h = 2.2 + (i % 3) * 1.1;
      const r = 2.3 - (h - 2.2) * 0.32;
      return {
        memory: m,
        position: [Math.cos(angle) * r, h, Math.sin(angle) * r],
        color: palette[i % palette.length],
      };
    });
  }, [items]);

  return (
    <Breath>
    <group position={[-3.6, 0, -1.6]}>
      <mesh position={[0, 2.4, 0]} castShadow>
        <coneGeometry args={[2.7, 5.2, 10]} />
        <meshStandardMaterial color={PINE} roughness={0.85} />
      </mesh>
      <mesh position={[0, 4.1, 0]} castShadow>
        <coneGeometry args={[2.0, 4.0, 10]} />
        <meshStandardMaterial color={PINE} roughness={0.85} />
      </mesh>
      <mesh position={[0, 5.5, 0]} castShadow>
        <coneGeometry args={[1.3, 2.8, 10]} />
        <meshStandardMaterial color={PINE} roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.22, 0.28, 1, 8]} />
        <meshStandardMaterial color="#5b3a29" />
      </mesh>
      <GlowDot position={[0, 7.1, 0]} color={WARM} size={0.28} />
      <pointLight position={[0, 4, 0]} color={WARM} intensity={1.2} distance={12} />
      {ornaments.map(({ memory, position, color }) => (
        <group
          key={memory.id}
          position={position}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(memory);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh>
            <sphereGeometry args={[0.32, 12, 12]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} metalness={0.5} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.28, 0]}>
            <torusGeometry args={[0.08, 0.025, 6, 12]} />
            <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
    </Breath>
  );
}

function Cottage({ onSelect }) {
  const memory = memories.find((m) => m.id === 'future-home');
  return (
    <Breath>
    <group position={[3.6, 0, -2.2]}>
      <mesh position={[0, 1.3, 0]} castShadow>
        <boxGeometry args={[3.4, 2.6, 2.8]} />
        <meshStandardMaterial color="#e8dcc8" roughness={0.85} />
      </mesh>
      <mesh position={[0, 3.2, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[2.85, 2.4, 4]} />
        <meshStandardMaterial color={SNOW} roughness={0.9} />
      </mesh>
      <mesh position={[0, 3.2, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[2.65, 2.1, 4]} />
        <meshStandardMaterial color={RED} roughness={0.7} />
      </mesh>
      <mesh position={[0.9, 4.7, 0]}>
        <boxGeometry args={[0.45, 0.9, 0.45]} />
        <meshStandardMaterial color="#7a5a4a" />
      </mesh>
      {[-0.95, 0.95].map((x) => (
        <mesh key={x} position={[x, 1.4, 1.42]}>
          <planeGeometry args={[0.75, 0.75]} />
          <meshStandardMaterial color={WARM} emissive={WARM} emissiveIntensity={1.0} />
        </mesh>
      ))}
      <mesh
        position={[0, 1.0, 1.44]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(memory);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <boxGeometry args={[0.8, 1.7, 0.1]} />
        <meshStandardMaterial color="#7a3b3b" emissive={ROSE} emissiveIntensity={0.35} />
      </mesh>
      <pointLight position={[0, 1.6, 2.2]} color={WARM} intensity={0.9} distance={9} />
    </group>
    </Breath>
  );
}

function SwansPond({ onSelect }) {
  const swans = memories.filter((m) => m.landmark === 'pond');
  return (
    <Breath>
    <group position={[0, 0, 3.4]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <circleGeometry args={[2.5, 32]} />
        <meshPhysicalMaterial color="#6ea8c9" roughness={0.08} metalness={0.2} transmission={0.4} transparent opacity={0.85} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <ringGeometry args={[2.45, 2.75, 32]} />
        <meshStandardMaterial color={SNOW} />
      </mesh>
      {swans.map((memory, i) => (
        <group
          key={memory.id}
          position={[i === 0 ? -0.7 : 0.7, 0.25, i === 0 ? -0.2 : 0.3]}
          rotation={[0, i === 0 ? 0.5 : -0.5, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(memory);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh>
            <sphereGeometry args={[0.42, 12, 10]} />
            <meshStandardMaterial color="#fffaf5" roughness={0.6} />
          </mesh>
          <mesh position={[0, 0.45, -0.18]}>
            <capsuleGeometry args={[0.11, 0.45, 4, 8]} />
            <meshStandardMaterial color="#fffaf5" />
          </mesh>
          <mesh position={[0, 0.78, -0.28]}>
            <sphereGeometry args={[0.13, 8, 8]} />
            <meshStandardMaterial color="#fffaf5" />
          </mesh>
          <mesh position={[0.09, 0.78, -0.4]}>
            <coneGeometry args={[0.04, 0.16, 6]} />
            <meshStandardMaterial color="#e08b4a" />
          </mesh>
        </group>
      ))}
    </group>
    </Breath>
  );
}

function Mailbox({ onSelect }) {
  return (
    <Breath>
    <group
      position={[-1.2, 0, 4.4]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect({ id: 'letter', title: 'A letter from Green', subtitle: 'Open when you are ready', message: '', landmark: 'mailbox' });
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh position={[0, 0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 1.6, 8]} />
        <meshStandardMaterial color="#4a3a35" />
      </mesh>
      <mesh position={[0, 1.7, 0]}>
        <boxGeometry args={[0.85, 0.6, 0.6]} />
        <meshStandardMaterial color={RED} emissive={RED} emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[0, 2.02, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.3, 0.3, 0.85, 12, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color={RED} />
      </mesh>
      <GlowDot position={[0, 2.3, 0]} color={GOLD} size={0.1} />
    </group>
    </Breath>
  );
}

function ChristmasShop({ onStage }) {
  return (
    <Breath>
    <group
      position={[4.4, 0, 3.0]}
      onClick={(e) => {
        e.stopPropagation();
        onStage(STAGES.SHOP);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh position={[0, 1.0, 0]} castShadow>
        <boxGeometry args={[2.0, 2.0, 1.8]} />
        <meshStandardMaterial color="#f0dfc8" />
      </mesh>
      <mesh position={[0, 2.25, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[1.65, 1.1, 4]} />
        <meshStandardMaterial color={SNOW} />
      </mesh>
      <mesh position={[0, 1.15, 0.92]}>
        <planeGeometry args={[1.3, 0.9]} />
        <meshStandardMaterial color={WARM} emissive={WARM} emissiveIntensity={1.0} />
      </mesh>
      <pointLight position={[0, 1.5, 1.5]} color={WARM} intensity={0.7} distance={7} />
      <Billboard position={[0, 3.0, 0]}>
        <Text fontSize={0.26} color={GOLD} outlineWidth={0.01} outlineColor="#1a1a2e">
          {storeInfo.name}
        </Text>
      </Billboard>
    </group>
    </Breath>
  );
}

function Constellation({ onSelect }) {
  const stars = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      pts.push([Math.cos(a) * 3.4, 7.2 + Math.sin(i * 1.7) * 1.2, -3.5 + Math.sin(a) * 2.6]);
    }
    return pts;
  }, []);

  return (
    <Breath>
    <group
      onClick={(e) => {
        e.stopPropagation();
        onSelect({
          id: 'constellation',
          title: 'Our constellation',
          subtitle: 'Everything still to come',
          message: 'Marriage, three kids, two dogs, a shared home, and businesses we build together.',
          image: null,
        });
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {stars.map((p, i) => (
        <GlowDot key={i} position={p} color={GOLD} size={0.13} />
      ))}
    </group>
    </Breath>
  );
}

function SandyFigure({ onStage }) {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.25;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
    }
  });

  return (
    <Breath>
    <group
      ref={group}
      position={[0.6, 0, 1.4]}
      onClick={(e) => {
        e.stopPropagation();
        onStage(STAGES.AVATAR);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh position={[0, 0.6, 0]} castShadow>
        <coneGeometry args={[0.45, 1.2, 12]} />
        <meshStandardMaterial color={ROSE} roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.28, 16, 16]} />
        <meshStandardMaterial color="#8d5a3b" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.6, -0.04]}>
        <sphereGeometry args={[0.34, 16, 16]} />
        <meshStandardMaterial color="#1c1512" roughness={0.95} />
      </mesh>
      <Billboard position={[0, 2.25, 0]}>
        <Text fontSize={0.22} color={WARM}>
          {relationship.recipient}
        </Text>
      </Billboard>
      <pointLight position={[0, 1.8, 0.8]} color={ROSE} intensity={0.5} distance={5} />
    </group>
    </Breath>
  );
}

function Trees() {
  const positions = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const r = 7.2 + (i % 3) * 0.7;
      arr.push([Math.cos(a) * r, Math.sin(a) * r, 0.7 + (i % 4) * 0.25]);
    }
    return arr;
  }, []);
  return (
    <group>
      {positions.map(([x, z, s], i) => (
        <group key={i} position={[x, 0, z]} scale={s}>
          <mesh position={[0, 1.0, 0]}>
            <coneGeometry args={[0.75, 2.0, 7]} />
            <meshStandardMaterial color={PINE} />
          </mesh>
          <mesh position={[0, 1.9, 0]}>
            <coneGeometry args={[0.5, 1.3, 7]} />
            <meshStandardMaterial color={SNOW} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function Village({ onSelect, onStage }) {
  return (
    <group position={[0, 7.0, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <circleGeometry args={[10.5, 48]} />
        <meshStandardMaterial color={SNOW} roughness={0.95} />
      </mesh>
      <Trees />
      <MemoryTree onSelect={onSelect} />
      <Cottage onSelect={onSelect} />
      <SwansPond onSelect={onSelect} />
      <Mailbox onSelect={onSelect} />
      <ChristmasShop onStage={onStage} />
      <Constellation onSelect={onSelect} />
      <SandyFigure onStage={onStage} />
      <Billboard position={[0, 6.4, 0]}>
        <Text fontSize={0.45} color="#ffffff" font="/DancingScript-VariableFont_wght.ttf">
          {relationship.title}
        </Text>
      </Billboard>
    </group>
  );
}


