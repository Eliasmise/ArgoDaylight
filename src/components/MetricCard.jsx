import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

function useCountUp(target, active, decimals = 0) {
  const reducedMotion = useReducedMotion();
  const [value, setValue] = useState(active ? target : 0);
  const valueRef = useRef(value);

  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  useEffect(() => {
    if (!active || reducedMotion) {
      setValue(active ? target : 0);
      valueRef.current = active ? target : 0;
      return undefined;
    }

    const start = valueRef.current;
    const change = target - start;
    const startTime = performance.now();
    const duration = 1050 + Math.random() * 450;
    let frameId;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const next = start + change * eased;
      valueRef.current = next;
      setValue(next);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, active, reducedMotion]);

  return value.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

const toneClasses = {
  cyan: 'text-argo-cyan from-argo-cyan/70 to-argo-yellow/70',
  yellow: 'text-argo-yellow from-argo-yellow/80 to-argo-green/70',
  green: 'text-argo-green from-argo-green/70 to-argo-cyan/70',
  rose: 'text-argo-rose from-argo-rose/70 to-argo-yellow/70',
};

export default function MetricCard({
  label,
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  trend,
  active,
  tone = 'cyan',
  delay = 0,
}) {
  const display = useCountUp(value, active, decimals);
  const gradient = toneClasses[tone] || toneClasses.cyan;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.45 }}
      className="relative overflow-hidden rounded-sm border border-cyan-200/12 bg-[#061831]/82 p-4"
    >
      <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${gradient}`} />
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-argo-muted">{label}</p>
      <p className={`mt-3 font-display text-3xl font-bold ${gradient.split(' ')[0]}`}>
        {prefix}
        {display}
        {suffix}
      </p>
      {trend && <p className="mt-2 text-sm text-slate-300">{trend}</p>}
      <div className="mt-4 flex h-8 items-end gap-1.5" aria-hidden="true">
        {[0.36, 0.58, 0.42, 0.78, 0.62, 0.9, 0.72].map((height, index) => (
          <span
            key={height + index}
            className={`metric-bar w-full rounded-t-sm bg-gradient-to-t ${gradient}`}
            style={{
              height: `${height * 100}%`,
              animationDelay: `${delay + index * 0.04}s`,
            }}
          />
        ))}
      </div>
    </motion.article>
  );
}
