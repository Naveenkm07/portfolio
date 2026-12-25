import { useEffect, useState } from 'react';

/**
 * Returns true only when the primary input supports fine pointer hovering (desktop/mouse),
 * preventing expensive tilt/cursor effects on touchscreens.
 */
export function useFinePointer() {
  const [isFine, setIsFine] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setIsFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isFine;
}
