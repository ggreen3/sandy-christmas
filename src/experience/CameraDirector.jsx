import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { STAGES } from '../hooks/useExperienceState';

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function CameraDirector({ stage, controlsRef, onEntered }) {
  const { camera } = useThree();
  const t = useRef(0);
  const flying = useRef(false);
  const entered = useRef(false);
  const onEnteredRef = useRef(onEntered);
  onEnteredRef.current = onEntered;

  useEffect(() => {
    if (stage === STAGES.ENTERING && !flying.current) {
      flying.current = true;
      t.current = 0;
      if (controlsRef?.current) controlsRef.current.enabled = false;
    }
    if (stage === STAGES.INTRO) {
      flying.current = false;
      entered.current = false;
      t.current = 0;
    }
  }, [stage, controlsRef]);

  useFrame((state, delta) => {
    if (stage === STAGES.INTRO) {
      camera.position.set(0, 0, 5);
      camera.lookAt(0, 0, 0);
      return;
    }
    if (flying.current) {
      t.current = Math.min(1, t.current + delta / 2.0);
      const e = easeInOut(t.current);
      if (e < 0.6) {
        const p = e / 0.6;
        camera.position.set(0.05 * p, 0.25 * p, 5 - 4.9 * p);
      } else {
        const p = (e - 0.6) / 0.4;
        camera.position.set(0, 0.25 + 0.30 * p, 0.1 + 0.45 * p);
      }
      camera.lookAt(0, 0.25 - 0.40 * e, 0);
      if (t.current >= 1) {
        flying.current = false;
        entered.current = true;
        if (controlsRef?.current) {
          controlsRef.current.target.set(0, 0.2, 0);
          controlsRef.current.update();
        }
        onEnteredRef.current?.();
      }
    }
  });

  return null;
}
