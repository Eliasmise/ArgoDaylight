import { ArrowDownRight, CircuitBoard, Crosshair, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import ConstellationCanvas from './ConstellationCanvas.jsx';
import TerminalPanel from './TerminalPanel.jsx';

const terminalLines = [
  '> scan systems',
  'Domo ............. detected',
  'Snowflake ........ detected',
  'BigQuery ......... detected',
  'dbt .............. detected',
  'Airflow .......... detected',
  'Dashboards ....... drifting',
  'Pipelines ........ unstable',
  'Running Argo Constellation Engine...',
  'Status: clarity forming',
];

const signalChips = ['lineage', 'freshness', 'governance', 'AI workflows'];

export default function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="signal"
      className="relative flex min-h-screen items-start overflow-hidden px-5 pb-24 pt-32 sm:px-8 sm:pt-36 lg:px-10"
    >
      <ConstellationCanvas
        className="constellation-mask"
        density={1.28}
        maxNodes={132}
        connectDistance={150}
        variant="hero"
        interactive
        showArgoMark
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_54%_40%,rgba(131,212,224,0.12),transparent_33rem),linear-gradient(180deg,rgba(2,8,23,0.15),rgba(2,8,23,0.82))]" />
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/10 shadow-[inset_0_0_80px_rgba(131,212,224,0.08)]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_0.78fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-3 border border-cyan-200/18 bg-cyan-100/5 px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-argo-cyan"
          >
            <Crosshair className="h-4 w-4 text-argo-yellow" aria-hidden="true" />
            ARGO WEBSITE THROWDOWN
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: reducedMotion ? 0 : 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.86, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-5xl font-display text-5xl font-bold leading-[0.94] text-white sm:text-7xl lg:text-7xl 2xl:text-8xl"
          >
            Your data is scattered.
            <span className="mt-2 block text-transparent bg-clip-text bg-gradient-to-r from-white via-argo-cyan to-argo-yellow">
              We make it a constellation.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: reducedMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl"
          >
            Argo Analytics engineers the pipelines, dashboards, automations, and AI workflows that turn
            disconnected systems into trusted business intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="#engine"
              className="yellow-button inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 text-sm font-extrabold sm:text-base"
            >
              Enter the Constellation Engine
              <ArrowDownRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="#spellbook"
              className="ghost-button inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 text-sm font-bold sm:text-base"
            >
              View Capabilities
              <Sparkles className="h-5 w-5 text-argo-cyan" aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.9 }}
            className="mt-10 flex flex-wrap gap-3"
          >
            {signalChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-cyan-200/14 bg-cyan-100/5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.18em] text-argo-muted"
              >
                {chip}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="relative">
          <motion.div
            aria-hidden="true"
            animate={reducedMotion ? {} : { rotate: [0, 1.4, -1, 0], y: [0, -10, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="premium-breathe absolute -left-8 top-7 hidden h-28 w-28 border border-argo-yellow/30 bg-argo-yellow/8 shadow-yellow lg:block"
          >
            <div className="absolute inset-5 border-l-2 border-r-2 border-t-2 border-argo-yellow/80" />
          </motion.div>
          <TerminalPanel lines={terminalLines} className="relative z-10 mx-auto max-w-xl" />
          <motion.div
            initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="glassy mt-5 grid grid-cols-2 gap-3 rounded-sm p-3"
          >
            {[
              ['Health', '94%'],
              ['Uptime', '99.7%'],
              ['Manual', '-42 hrs/wk'],
              ['Stale', '317 found'],
            ].map(([label, value]) => (
              <div key={label} className="border border-white/8 bg-white/[0.03] p-3">
                <p className="break-words font-mono text-[9px] uppercase tracking-[0.14em] text-argo-muted">
                  {label}
                </p>
                <p className="mt-2 flex min-w-0 items-center gap-2 font-display text-base font-bold leading-tight text-white">
                  <CircuitBoard className="h-4 w-4 shrink-0 text-argo-cyan" aria-hidden="true" />
                  <span className="min-w-0 break-words">{value}</span>
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
