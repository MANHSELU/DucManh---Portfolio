import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";

export default function Atmosphere() {
  return (
    <>
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={1.1} luminanceThreshold={0.62} luminanceSmoothing={0.25} radius={0.7} />
        <Vignette offset={0.28} darkness={0.75} />
      </EffectComposer>
    </>
  );
}
