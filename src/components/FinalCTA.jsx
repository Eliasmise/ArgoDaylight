import { ArrowUp, CalendarDays } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import ConstellationCanvas from './ConstellationCanvas.jsx';
import TerminalPanel from './TerminalPanel.jsx';

const finalLines = ['Argo Constellation Engine complete.', 'Signal status: clear.'];

export default function FinalCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contact" className="relative overflow-hidden px-5 py-28 sm:px-8 lg:px-10">
      <ConstellationCanvas
        density={1.04}
        maxNodes={112}
        connectDistance={170}
        variant="final"
        formation
        showArgoMark
        interactive={false}
        opacity={0.95}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,8,23,0.46),rgba(2,8,23,0.9))]" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.7fr]">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.75 }}
        >
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-argo-yellow">
            final convergence
          </p>
          <h2 className="max-w-4xl font-display text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Ready to turn scattered data into a constellation?
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-200">
            Bring the messy systems, stale dashboards, failed refreshes, unclear metrics, and manual
            workflows. Argo will help you map them, engineer them, and turn them into intelligence your team
            can trust.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="mailto:interest@argoanalytics.ai"
              className="yellow-button inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 font-extrabold"
            >
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
              Schedule a Call
            </a>
            <a
              href="#signal"
              className="ghost-button inline-flex items-center justify-center gap-2 rounded-sm px-5 py-4 font-bold"
            >
              <ArrowUp className="h-5 w-5 text-argo-cyan" aria-hidden="true" />
              Explore the Engine Again
            </a>
          </div>
        </motion.div>

        <TerminalPanel lines={finalLines} title="CONVERGENCE LOG" speed={32} className="min-h-[260px]" />
      </div>
    </section>
  );
}
