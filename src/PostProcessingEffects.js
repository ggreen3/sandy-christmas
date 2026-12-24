import { EffectComposer, Bloom, HueSaturation, Vignette, SMAA } from '@react-three/postprocessing'

export default function PostProcessingEffects() {
  return (
    <EffectComposer disableNormalPass multisampling={0}>
      <SMAA />
      <Bloom mipmapBlur luminanceThreshold={1.15} intensity={0.55} luminanceSmoothing={0.08} />
      <HueSaturation hue={0.12} saturation={0.2} />
      <Vignette darkness={0.45} offset={0.35} />
    </EffectComposer>
  )
}
