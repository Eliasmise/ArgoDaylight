import { ArrowUp, CalendarDays } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import ConstellationCanvas from './ConstellationCanvas.jsx';
import TerminalPanel from './TerminalPanel.jsx';

const finalLines = ['Constellation aligned.', 'Signal clear.'];

export default function FinalCTA() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="contact" className="relative min-h-screen overflow-hidden px-5 py-28 sm:px-8 lg:px-10">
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
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,251,255,0.58),rgba(236,248,252,0.88))]" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.7fr]">
        <motion.div
          initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.75 }}
        >
          <p className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.28em] text-argo-yellow">
            contact
          </p>
          <h2 className="max-w-4xl font-display text-5xl font-bold leading-tight text-argo-white sm:text-6xl lg:text-7xl">
            Bring the system into daylight.
          </h2>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-argo-muted">
            Domo. Pipelines. Dashboards. Governance. AI operations.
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
              Back to Top
            </a>
          </div>
        </motion.div>

        <TerminalPanel lines={finalLines} title="ARGO" speed={32} className="min-h-[260px]" />
      </div>
    </section>
  );
}
