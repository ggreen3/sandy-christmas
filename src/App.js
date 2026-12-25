import { Canvas } from '@react-three/fiber'
import { Loader, PositionalAudio } from '@react-three/drei'
import { useState, Suspense, useRef, useCallback, useEffect } from 'react'
import PostProcessingEffects from './PostProcessingEffects'
import SnowGlobeModel from './SnowGlobeModel'
import Overlay from './Overlay'
import SceneSetup from './Scene'

import CameraDirector from './experience/CameraDirector'
import { useExperienceState, STAGES } from './hooks/useExperienceState'
import { relationship } from './data/content'
import GalleryRoom from './experience/GalleryRoom'

export default function App() {
  const audioRef = useRef()
  const controlsRef = useRef()
  const isMobile = window.innerWidth < 768
  const canvasConfig = { antialias: false, depth: false, stencil: false, alpha: false }
  const state = useExperienceState()
  const [entered, setEntered] = useState(false)

  const inside = state.stage !== STAGES.INTRO && state.stage !== STAGES.ENTERING

  const startJourney = useCallback(() => {
    state.setAudioReady(true)
    state.setStage(STAGES.ENTERING)
  }, [state])

  const onEntered = useCallback(() => {
    setEntered(true)
    state.setStage(STAGES.VILLAGE)
    // after a brief pause, naturally draw her into the art gallery
    const timer = setTimeout(() => state.setStage(STAGES.GALLERY), 2000)
    return () => clearTimeout(timer)
  }, [state])

  useEffect(() => {
    document.title = `${relationship.title} â€” For ${relationship.recipient}`
  }, [])

  return (
    <>
      <Canvas
        onClick={() => !state.audioReady && state.setAudioReady(true)}
        gl={canvasConfig}
        camera={{ position: [0, 0, 5], fov: 35, far: 20000 }}
        dpr={isMobile ? 1 : 1.5}
      >
        <Suspense fallback={null}>
          <SceneSetup isMobile={isMobile} controlsRef={controlsRef} entered={entered} stage={state.stage} />
          <CameraDirector stage={state.stage} controlsRef={controlsRef} onEntered={onEntered} />
          <SnowGlobeModel
            isMobile={isMobile}
            position={[0, -1.1, 0]}
            scale={0.09}
            inside={inside}
            onSelect={state.discover}
            onStage={state.setStage}
          />
          {state.stage === STAGES.GALLERY && <GalleryRoom controlsRef={controlsRef} />}
          <PositionalAudio
            ref={audioRef}
            loop
            url='/music.mp3'
            distance={0.05}
            autoplay={state.audioReady}
            key={state.audioReady}
          />
          <PositionalAudio
            loop
            url='/music.mp3'
            distance={0.5}
            autoplay={state.audioReady}
            key="ambient"
          />
          <PostProcessingEffects />
        </Suspense>
      </Canvas>
      <Overlay state={state} onStart={startJourney} />
      <Loader />
    </>
  )
}






