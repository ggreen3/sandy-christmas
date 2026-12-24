import { EffectComposer, Bloom, HueSaturation, Vignette, SMAA, ChromaticAberration } from '@react-three/postprocessing'

export default function PostProcessingEffects() {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <SMAA />
      <Bloom mipmapBlur luminanceThreshold={1.1} intensity={0.6} luminanceSmoothing={0.1} />
      <HueSaturation hue={0.15} saturation={0.25} />
      <Vignette darkness={0.5} offset={0.3} />
      <ChromaticAberration offset={[0.0005, 0.0005]} radialModulation={false} opacity={0.4} />
    </EffectComposer>
  )
}
