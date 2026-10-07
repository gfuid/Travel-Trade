import { useEffect, useState } from 'react';
import { initMotionSystem, setupScrollAnimations, getLenis } from '../services/motionSystem';

/**
 * Hook to integrate Lenis smooth scrolling and GSAP ScrollTrigger animations.
 * Provides real-time scroll progress (0-1) and controls.
 */
export function useScrollReveal(dependencies: unknown[] = []) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const motion = initMotionSystem({
      onScrollProgress: (progress) => {
        setScrollProgress(progress);
      }
    });

    // Refresh animations when route, data, or DOM changes
    motion.refresh();

    return () => {
      // Don't fully destroy Lenis across page changes, just refresh animations
      setupScrollAnimations();
    };
  }, dependencies);

  return {
    scrollProgress,
    lenis: getLenis()
  };
}
