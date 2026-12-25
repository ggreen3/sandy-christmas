import { Environment, Lightformer, OrbitControls, Stars } from '@react-three/drei'
import Fireflies from './Fireflies'
import { STAGES } from './hooks/useExperienceState'

export default function SceneSetup({ isMobile, controlsRef, entered, stage }) {
  const inGallery = stage === STAGES.GALLERY;
  return (
    <>
      <color attach='background' args={[inGallery ? '#120d18' : '#0a1428']} />
      {!inGallery && <fog attach='fog' args={['#0a1428', 8, 25]} />}
      <ambientLight intensity={inGallery ? 0.45 : 0.35} />
      <directionalLight position={[5, 10, 5]} intensity={inGallery ? 0.25 : 0.6} color={inGallery ? '#ffd8b0' : '#9fb8ff'} />
      {!inGallery && <Stars radius={80} depth={40} count={2500} factor={3} saturation={0} fade speed={0.6} />}
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        autoRotate={!inGallery}
        autoRotateSpeed={0.8}
        zoomSpeed={1}
        maxDistance={inGallery ? 9 : (isMobile ? 8 : 85.5)}
        maxPolarAngle={Math.PI / 2}
        minDistance={0.2}
        enabled={entered}
      />
      {!inGallery && (
        <Environment files='/background_hdr.exr' resolution={256} environmentIntensity={0.25}>
          <group rotation={[0, 0, 1]}>
            <Lightformer
              form='circle'
              intensity={2.5}
              position={[0, 10, -10]}
              scale={20}
              onUpdate={(self) => self.lookAt(0, 0, 0)}
            />
            <Lightformer
              intensity={0.9}
              onUpdate={(self) => self.lookAt(0, 0, 0)}
              position={[-5, 1, -1]}
              rotation-y={Math.PI / 2}
              scale={[50, 10, 1]}
            />
            <Lightformer
              intensity={0.1}
              onUpdate={(self) => self.lookAt(0, 0, 0)}
              position={[10, 1, 0]}
              rotation-y={-Math.PI / 2}
              scale={[50, 10, 1]}
            />
          </group>
        </Environment>
      )}
      {!inGallery && <Fireflies />}
    </>
  )
}
