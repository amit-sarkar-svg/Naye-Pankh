import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for animated count-up numbers triggered by scroll visibility.
 * Uses IntersectionObserver to detect when element enters viewport.
 *
 * @param {number} target - The number to count up to
 * @param {number} duration - Animation duration in ms (default 2000)
 * @param {number} delay - Delay before starting in ms (default 0)
 * @returns {{ count: number, ref: React.RefObject, hasAnimated: boolean }}
 */
export function useCountUp(target, duration = 2000, delay = 0) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  const animate = useCallback(() => {
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(target);
        setHasAnimated(true);
      }
    };

    setTimeout(() => requestAnimationFrame(step), delay);
  }, [target, duration, delay]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCount(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          animate();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animate, hasAnimated, target]);

  return { count, ref, hasAnimated };
}
