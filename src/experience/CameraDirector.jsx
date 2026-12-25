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
  const mode = useRef('intro'); // intro | globe | toGallery | gallery | toGlobe
  const modeT = useRef(0);
  const from = useRef({ pos: [0, 0, 5], look: [0, 0, 0] });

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
      mode.current = 'intro';
    }
    if (stage === STAGES.GALLERY && mode.current !== 'gallery' && mode.current !== 'toGallery') {
      from.current = {
        pos: [camera.position.x, camera.position.y, camera.position.z],
        look: controlsRef?.current ? [controlsRef.current.target.x, controlsRef.current.target.y, controlsRef.current.target.z] : [0, 0.2, 0],
      };
      mode.current = 'toGallery';
      modeT.current = 0;
      if (controlsRef?.current) controlsRef.current.enabled = false;
    }
    if (stage !== STAGES.GALLERY && (mode.current === 'gallery' || mode.current === 'toGallery')) {
      from.current = {
        pos: [camera.position.x, camera.position.y, camera.position.z],
        look: controlsRef?.current ? [controlsRef.current.target.x, controlsRef.current.target.y, controlsRef.current.target.z] : [0, -28.5, 0],
      };
      mode.current = 'toGlobe';
      modeT.current = 0;
      if (controlsRef?.current) controlsRef.current.enabled = false;
    }
  }, [stage, controlsRef, camera]);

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
        mode.current = 'globe';
        if (controlsRef?.current) {
          controlsRef.current.target.set(0, 0.2, 0);
          controlsRef.current.update();
          controlsRef.current.enabled = true;
        }
        onEnteredRef.current?.();
      }
      return;
    }

    if (mode.current === 'toGallery') {
      modeT.current = Math.min(1, modeT.current + delta / 1.8);
      const e = easeInOut(modeT.current);
      const fp = from.current.pos;
      const fl = from.current.look;
      // target: cozy room view
      const tp = [0, -28.5, 7.5];
      const tl = [0, -29.2, 0];
      camera.position.set(fp[0] + (tp[0] - fp[0]) * e, fp[1] + (tp[1] - fp[1]) * e, fp[2] + (tp[2] - fp[2]) * e);
      const lx = fl[0] + (tl[0] - fl[0]) * e;
      const ly = fl[1] + (tl[1] - fl[1]) * e;
      const lz = fl[2] + (tl[2] - fl[2]) * e;
      camera.lookAt(lx, ly, lz);
      if (controlsRef?.current) { controlsRef.current.target.set(lx, ly, lz); controlsRef.current.update(); }
      if (modeT.current >= 1) {
        mode.current = 'gallery';
        if (controlsRef?.current) {
          controlsRef.current.target.set(0, -29.2, 0);
          controlsRef.current.enabled = true;
          controlsRef.current.update();
        }
      }
      return;
    }

    if (mode.current === 'toGlobe') {
      modeT.current = Math.min(1, modeT.current + delta / 1.8);
      const e = easeInOut(modeT.current);
      const fp = from.current.pos;
      const fl = from.current.look;
      const tp = [0, 0.55, 0.55];
      const tl = [0, 0.2, 0];
      camera.position.set(fp[0] + (tp[0] - fp[0]) * e, fp[1] + (tp[1] - fp[1]) * e, fp[2] + (tp[2] - fp[2]) * e);
      const lx = fl[0] + (tl[0] - fl[0]) * e;
      const ly = fl[1] + (tl[1] - fl[1]) * e;
      const lz = fl[2] + (tl[2] - fl[2]) * e;
      camera.lookAt(lx, ly, lz);
      if (controlsRef?.current) { controlsRef.current.target.set(lx, ly, lz); controlsRef.current.update(); }
      if (modeT.current >= 1) {
        mode.current = 'globe';
        if (controlsRef?.current) {
          controlsRef.current.target.set(0, 0.2, 0);
          controlsRef.current.enabled = true;
          controlsRef.current.update();
        }
      }
      return;
    }
  });

  return null;
}
