import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger plugin once
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 0.85 });

let lenisInstance: Lenis | null = null;
let isInitialized = false;

export interface MotionSystemOptions {
  onScrollProgress?: (progress: number) => void;
}

export function initMotionSystem(options: MotionSystemOptions = {}): {
  lenis: Lenis | null;
  destroy: () => void;
  refresh: () => void;
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
} {
  if (typeof window === 'undefined') {
    return {
      lenis: null,
      destroy: () => {},
      refresh: () => {},
      scrollTo: () => {}
    };
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Initialize Lenis for smooth scrolling
  if (!lenisInstance && !reduceMotion) {
    lenisInstance = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false // Controlled via GSAP ticker
    });

    // Synchronize Lenis with GSAP ScrollTrigger
    lenisInstance.on('scroll', (e: { progress: number }) => {
      ScrollTrigger.update();
      if (options.onScrollProgress) {
        options.onScrollProgress(e.progress);
      }
    });

    // Drive Lenis RAF via GSAP ticker for synchronized 60-120fps smoothness
    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);
    isInitialized = true;
  }

  // Setup DOM animations
  setupScrollAnimations(reduceMotion);

  const refresh = () => {
    // Wait for DOM paint before recalculating scroll trigger positions
    setTimeout(() => {
      setupScrollAnimations(reduceMotion);
      ScrollTrigger.refresh();
    }, 60);
  };

  const scrollTo = (target: string | number | HTMLElement, offset = 0) => {
    if (lenisInstance) {
      lenisInstance.scrollTo(target, { offset, duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const destroy = () => {
    ScrollTrigger.getAll().forEach((st) => st.kill());
  };

  return {
    lenis: lenisInstance,
    destroy,
    refresh,
    scrollTo
  };
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

/**
 * Attaches GSAP ScrollTrigger reveals to elements with:
 * - data-reveal-group + data-reveal-item
 * - data-reveal="fade-up" | "scale" | "slide-left" | "slide-right"
 * - legacy .reveal-init
 * - data-parallax
 */
export function setupScrollAnimations(reduceMotion = false) {
  if (typeof window === 'undefined') return;

  // Clear existing ScrollTriggers to prevent duplicate triggers on route transitions
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

  if (reduceMotion) {
    document.querySelectorAll('[data-reveal], [data-reveal-item], .reveal-init').forEach((el) => {
      gsap.set(el, { opacity: 1, visibility: 'visible', y: 0, x: 0, scale: 1 });
    });
    return;
  }

  // 1. Grouped Stagger Reveals (E.g. grids of cards, list items, features)
  const groups = document.querySelectorAll<HTMLElement>('[data-reveal-group]');
  groups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
    if (!items.length) return;

    gsap.set(items, { autoAlpha: 0, y: 32 });

    ScrollTrigger.create({
      trigger: group,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform'
        });
      }
    });
  });

  // 2. Individual Elements with data-reveal
  const reveals = document.querySelectorAll<HTMLElement>('[data-reveal]');
  reveals.forEach((el) => {
    // If it's already an item inside a group, let the group handle the stagger
    if (el.hasAttribute('data-reveal-item') && el.closest('[data-reveal-group]')) {
      return;
    }

    const mode = el.dataset.reveal || 'fade-up';
    let initialProps: gsap.TweenVars = { autoAlpha: 0, y: 32 };

    if (mode === 'slide-left') {
      initialProps = { autoAlpha: 0, x: 40 };
    } else if (mode === 'slide-right') {
      initialProps = { autoAlpha: 0, x: -40 };
    } else if (mode === 'scale') {
      initialProps = { autoAlpha: 0, scale: 0.94, y: 16 };
    }

    gsap.set(el, initialProps);

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      }
    });
  });

  // 3. Backward Compatibility for .reveal-init elements
  const legacyInits = document.querySelectorAll<HTMLElement>('.reveal-init:not([data-reveal]):not([data-reveal-item])');
  legacyInits.forEach((el) => {
    gsap.set(el, { autoAlpha: 0, y: 28 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform'
        });
      }
    });
  });

  // 4. Subtle Parallax for Hero & Accent backgrounds
  const parallaxes = document.querySelectorAll<HTMLElement>('[data-parallax]');
  parallaxes.forEach((el) => {
    const speed = parseFloat(el.dataset.parallaxSpeed || '0.2');
    gsap.fromTo(
      el,
      { y: 0 },
      {
        y: () => 100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      }
    );
  });
}
