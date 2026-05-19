import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function TerminalPanel({
  lines,
  title = 'ARGO ENGINE',
  className = '',
  speed = 18,
  loop = false,
}) {
  const reducedMotion = useReducedMotion();
  const stableLines = useMemo(() => lines, [lines]);
  const [visibleLines, setVisibleLines] = useState(() => stableLines.map(() => ''));

  useEffect(() => {
    if (reducedMotion) {
      setVisibleLines(stableLines);
      return undefined;
    }

    let lineIndex = 0;
    let charIndex = 0;
    let timeoutId;
    let cancelled = false;
    const output = stableLines.map(() => '');

    const tick = () => {
      if (cancelled) return;
      if (lineIndex >= stableLines.length) {
        if (loop) {
          timeoutId = window.setTimeout(() => {
            output.fill('');
            lineIndex = 0;
            charIndex = 0;
            setVisibleLines([...output]);
            tick();
          }, 2600);
        }
        return;
      }

      output[lineIndex] = stableLines[lineIndex].slice(0, charIndex + 1);
      setVisibleLines([...output]);

      charIndex += 1;
      if (charIndex >= stableLines[lineIndex].length) {
        lineIndex += 1;
        charIndex = 0;
        timeoutId = window.setTimeout(tick, 165);
      } else {
        const jitter = Math.round(Math.random() * 24);
        timeoutId = window.setTimeout(tick, speed + jitter);
      }
    };

    timeoutId = window.setTimeout(tick, 450);
    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [stableLines, reducedMotion, speed, loop]);

  return (
    <motion.div
      initial={{ opacity: 0, y: reducedMotion ? 0 : 22, scale: reducedMotion ? 1 : 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`glassy terminal-grid angular-panel overflow-hidden rounded-sm ${className}`}
    >
      <div className="flex items-center justify-between border-b border-cyan-200/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-argo-rose shadow-[0_0_12px_rgba(255,107,154,0.8)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-argo-yellow shadow-[0_0_12px_rgba(243,234,42,0.8)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-argo-green shadow-[0_0_12px_rgba(112,242,182,0.8)]" />
        </div>
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-argo-muted">{title}</p>
      </div>
      <div className="min-h-[246px] px-4 py-4 font-mono text-xs leading-6 text-cyan-50/88 sm:text-sm">
        {visibleLines.map((line, index) => {
          const isLastTyping =
            !reducedMotion && index === visibleLines.findLastIndex((entry) => entry.length > 0);
          return (
            <p key={`${line}-${index}`} className={isLastTyping ? 'typing-caret' : ''}>
              {line || '\u00A0'}
            </p>
          );
        })}
      </div>
    </motion.div>
  );
}
