import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface UseCountUpOptions {
  target: number;
  duration?: number;
  start?: boolean;
}

export function useCountUp({
  target,
  duration = 1400,
  start = true,
}: UseCountUpOptions): number {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState<number>(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion || duration <= 0) {
      setCount(target);
      return;
    }

    let animationFrameId: number;
    let startTime: number | null = null;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [target, duration, start, prefersReducedMotion]);

  return count;
}
