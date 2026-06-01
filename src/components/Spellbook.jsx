import { useEffect, useState } from 'react';
import {
  Activity,
  Bot,
  Gauge,
  Network,
  Search,
  Sparkles,
  TerminalSquare,
  Trash2,
  UsersRound,
  WandSparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const services = [
  {
    title: 'Lineage Inspector',
    command: 'lineage',
    icon: Search,
    copy: 'Datasets. Flows. Cards. Logic.',
    output: 'Dependency maps with owners and risk.',
  },
  {
    title: 'Magic ETL to SQL',
    command: 'migration',
    icon: WandSparkles,
    copy: 'Visual flows into warehouse logic.',
    output: 'SQL, validation notes, migration checkpoints.',
  },
  {
    title: 'Domo Cleanup',
    command: 'domo',
    icon: Trash2,
    copy: 'Cards. Dataflows. Datasets. Owners.',
    output: 'Cleanup queue, owner map, risk score.',
  },
  {
    title: 'Pipeline Monitoring',
    command: 'freshness',
    icon: Activity,
    copy: 'Failures, freshness, timing, alerts.',
    output: 'Monitoring rules and escalation paths.',
  },
  {
    title: 'Data Architecture',
    command: 'architecture',
    icon: Network,
    copy: 'Domains, contracts, metric layers.',
    output: 'Structures your builders can extend.',
  },
  {
    title: 'AI Workflow Automation',
    command: 'ai ops',
    icon: Bot,
    copy: 'Assistants, routing, review, evals.',
    output: 'Human-reviewed automation with logs.',
  },
  {
    title: 'Dashboard Rescue',
    command: 'bi',
    icon: Gauge,
    copy: 'Broken reports, unclear KPIs, trust.',
    output: 'Aligned definitions and tested views.',
  },
  {
    title: 'User Operations',
    command: 'access',
    icon: UsersRound,
    copy: 'Users, groups, permissions, subscriptions.',
    output: 'Repeatable admin workflows.',
  },
];

export default function Spellbook() {
  const [selected, setSelected] = useState(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <SectionWrapper
      id="services"
      eyebrow="01 / Services"
      title="What we do."
      copy="Short list. Sharp work."
      className="bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(225,242,250,0.62),rgba(255,255,255,0))]"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-120px' }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.075 } },
        }}
        className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.button
              key={service.title}
              type="button"
              variants={{
                hidden: { opacity: 0, y: reducedMotion ? 0 : 28 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      y: -8,
                      rotateX: 2,
                      rotateY: -2,
                    }
              }
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelected(service)}
              className="spell-card angular-panel min-h-[252px] overflow-hidden rounded-sm border border-cyan-200/28 bg-white/72 p-6 text-left shadow-signal outline-none transition-colors hover:border-argo-yellow/46 focus-visible:border-argo-yellow/70"
            >
              <div className="mb-7 flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center border border-cyan-200/22 bg-cyan-100/8 text-argo-cyan">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <Sparkles className="h-5 w-5 text-argo-yellow/80" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-argo-white">{service.title}</h3>
              <p className="mt-4 w-fit rounded-sm border border-argo-yellow/24 bg-argo-yellow/8 px-3 py-2 font-mono text-xs uppercase tracking-[0.18em] text-argo-yellow">
                {service.command}
              </p>
              <p className="mt-5 text-sm leading-6 text-argo-muted">{service.copy}</p>
            </motion.button>
          );
        })}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-white/76 px-5 py-8 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="presentation"
            onMouseDown={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="spellbook-modal-title"
              onMouseDown={(event) => event.stopPropagation()}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 24, scale: reducedMotion ? 1 : 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: reducedMotion ? 0 : 18, scale: reducedMotion ? 1 : 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="glassy angular-panel relative w-full max-w-2xl overflow-hidden rounded-sm p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close service detail"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-cyan-200/30 bg-white/60 text-argo-white transition hover:border-argo-yellow/50 hover:text-argo-yellow"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="mb-8 flex h-14 w-14 items-center justify-center border border-argo-yellow/34 bg-argo-yellow/8 text-argo-yellow shadow-yellow">
                {selected.icon && <selected.icon className="h-7 w-7" aria-hidden="true" />}
              </div>
              <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-argo-cyan">
                <TerminalSquare className="h-4 w-4" aria-hidden="true" />
                Service
              </p>
              <h3 id="spellbook-modal-title" className="font-display text-3xl font-bold text-argo-white sm:text-4xl">
                {selected.title}
              </h3>
              <p className="mt-5 w-fit rounded-sm border border-argo-yellow/20 bg-argo-yellow/8 px-4 py-3 font-mono text-sm uppercase tracking-[0.18em] text-argo-yellow">
                {selected.command}
              </p>
              <p className="mt-6 text-lg leading-8 text-argo-muted">{selected.copy}</p>
              <div className="mt-7 border-l-2 border-argo-cyan/54 bg-cyan-100/5 p-5">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-argo-muted">Output</p>
                <p className="mt-3 leading-7 text-argo-white">{selected.output}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
