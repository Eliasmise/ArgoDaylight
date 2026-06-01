import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function SectionWrapper({
  id,
  eyebrow,
  title,
  copy,
  children,
  className = '',
  contentClassName = '',
  align = 'left',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-120px' });
  const reducedMotion = useReducedMotion();

  const visible = reducedMotion || isInView;

  return (
    <section id={id} ref={ref} className={`section-shell scroll-mt-28 px-5 py-24 sm:min-h-screen sm:px-8 lg:px-10 ${className}`}>
      <div className={`mx-auto max-w-7xl ${contentClassName}`}>
        {(eyebrow || title || copy) && (
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
          >
            {eyebrow && (
              <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-argo-yellow">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-4xl font-bold leading-tight text-argo-white sm:text-5xl lg:text-6xl">
                {title}
              </h2>
            )}
            {copy && <p className="mt-5 text-base leading-8 text-argo-muted sm:text-lg">{copy}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
