import { Bot, Database, FileInput, GitBranch, ShieldCheck, Workflow } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const stages = [
  {
    title: 'Sources',
    icon: FileInput,
    copy: 'APIs, SaaS, files, warehouses.',
  },
  {
    title: 'Ingestion',
    icon: Database,
    copy: 'Clean movement. Known timing.',
  },
  {
    title: 'Engineering',
    icon: GitBranch,
    copy: 'Models, tests, transformations.',
  },
  {
    title: 'Governance',
    icon: ShieldCheck,
    copy: 'Definitions, lineage, ownership.',
  },
  {
    title: 'Dashboards',
    icon: Workflow,
    copy: 'Reporting people trust.',
  },
  {
    title: 'AI Workflows',
    icon: Bot,
    copy: 'Assistants, evals, review loops.',
  },
];

export default function EnginePipeline() {
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="engine"
      eyebrow="02 / Engine"
      title="Ingestion to intelligence."
      copy="The operating path, end to end."
    >
      <div className="relative mt-16 overflow-hidden rounded-sm border border-cyan-200/30 bg-white/64 p-5 shadow-signal sm:p-8">
        <div className="absolute left-0 right-0 top-1/2 hidden h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-argo-cyan/42 to-transparent lg:block" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-16 -translate-y-1/2 lg:block">
          {[0, 1, 2, 3, 4, 5].map((item) => (
            <span
              key={item}
              className="data-particle"
              style={{
                animationDelay: `${item * 0.72}s`,
                top: `${44 + (item % 3) * 7}%`,
              }}
            />
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-6">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.article
                key={stage.title}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-120px' }}
                transition={{ delay: index * 0.1, duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                whileHover={reducedMotion ? undefined : { y: -7 }}
                className="engine-stage relative z-10 min-h-[220px] overflow-hidden rounded-sm border border-cyan-200/28 bg-white/78 p-5"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-argo-yellow/70 to-transparent" />
                <div
                  className="mb-7 flex h-12 w-12 items-center justify-center border border-cyan-200/24 bg-cyan-100/8 text-argo-cyan"
                  style={{ animation: reducedMotion ? undefined : 'pulseGlow 3.8s ease-in-out infinite' }}
                >
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-argo-yellow">
                  Stage {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="font-display text-2xl font-bold text-argo-white">{stage.title}</h3>
                <p className="mt-3 text-sm leading-6 text-argo-muted">{stage.copy}</p>
                <div className="absolute bottom-4 left-5 right-5 h-1 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full bg-gradient-to-r from-argo-cyan to-argo-yellow"
                    initial={{ scaleX: 0, transformOrigin: 'left' }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + index * 0.12, duration: 0.9 }}
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
