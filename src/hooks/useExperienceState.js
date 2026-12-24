import { useState, useCallback } from 'react';

export const STAGES = {
  INTRO: 'intro',
  ENTERING: 'entering',
  VILLAGE: 'village',
  MEMORY: 'memory',
  LETTER: 'letter',
  SHOP: 'shop',
  AVATAR: 'avatar',
  FINALE: 'finale',
  GALLERY: 'gallery',
  MOMENTS: 'moments',
};

export function useExperienceState() {
  const [stage, setStage] = useState(STAGES.INTRO);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [discovered, setDiscovered] = useState([]);
  const [audioReady, setAudioReady] = useState(false);
  const [muted, setMuted] = useState(false);

  const discover = useCallback((memory) => {
    if (memory) {
      setSelectedMemory(memory);
      setDiscovered((prev) => (prev.includes(memory.id) ? prev : [...prev, memory.id]));
      setStage(STAGES.MEMORY);
    }
  }, []);

  const closeOverlay = useCallback(() => {
    setSelectedMemory(null);
    setStage(STAGES.VILLAGE);
  }, []);

  return {
    stage,
    setStage,
    selectedMemory,
    discover,
    discovered,
    closeOverlay,
    audioReady,
    setAudioReady,
    muted,
    setMuted,
  };
}
