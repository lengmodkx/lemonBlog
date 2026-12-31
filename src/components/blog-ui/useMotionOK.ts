'use client';

import { useEffect, useState } from 'react';

/**
 * Starts false on SSR and first client render for strict hydration parity,
 * then enables motion/WebGL layers when prefers-reduced-motion is not set.
 */
export function useMotionOK(): boolean {
  const [motionOK, setMotionOK] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setMotionOK(!mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  return motionOK;
}
