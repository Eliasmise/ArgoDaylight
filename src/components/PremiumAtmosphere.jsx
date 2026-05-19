import { useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export default function PremiumAtmosphere() {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.3,
  });

  useEffect(() => {
    if (reducedMotion) return undefined;

    let frameId;
    let nextX = window.innerWidth / 2;
    let nextY = window.innerHeight / 2;

    const updatePosition = () => {
      document.documentElement.style.setProperty('--cursor-x', `${nextX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${nextY}px`);
      frameId = undefined;
    };

    const onPointerMove = (event) => {
      nextX = event.clientX;
      nextY = event.clientY;
      if (!frameId) frameId = window.requestAnimationFrame(updatePosition);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [reducedMotion]);

  return (
    <>
      <div className="premium-cursor-aura" aria-hidden="true" />
      <div className="fixed right-5 top-1/2 z-[70] hidden h-44 w-px -translate-y-1/2 overflow-hidden rounded-full bg-cyan-100/10 lg:block" aria-hidden="true">
        <motion.div
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-argo-yellow via-argo-cyan to-argo-green shadow-[0_0_18px_rgba(131,212,224,0.7)]"
          style={{ scaleY }}
        />
      </div>
    </>
  );
}
