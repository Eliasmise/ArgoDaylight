import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, CircleDot, DatabaseZap, Gauge, GitBranch, Sparkles } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const briefs = [
  {
    id: 'cleanup',
    label: 'Domo cleanup',
    icon: DatabaseZap,
    pain: 'Stale cards, orphaned dataflows, unclear owners, and an instance nobody trusts.',
    headline: 'Turn instance sprawl into a governed cleanup queue.',
    response: 'Argo inventories assets, traces lineage, scores risk, and turns cleanup into a visible operating backlog.',
    days: ['Asset scan', 'Owner mapping', 'Risk scoring', 'Cleanup queue'],
    metrics: ['317 stale assets found', '81% governance coverage', '42 hrs/week recovered'],
    command: 'clean_instance_junk()',
    shape: [
      [52, 52],
      [118, 126],
      [78, 176],
      [184, 66],
      [242, 142],
      [308, 88],
    ],
    clean: [
      [64, 154],
      [126, 96],
      [188, 154],
      [188, 62],
      [250, 116],
      [304, 154],
    ],
  },
  {
    id: 'trust',
    label: 'Metric trust',
    icon: Gauge,
    pain: 'KPIs disagree across dashboards, definitions spread, and leadership debates the numbers.',
    headline: 'Move from dashboard debate to one trusted metric layer.',
    response: 'Argo aligns definitions, validates logic, labels trusted reporting, and makes lineage visible to operators.',
    days: ['KPI contract', 'Logic review', 'Validation tests', 'Trusted views'],
    metrics: ['94% data health', '+18% trust score', '0 mystery owners'],
    command: 'restore_metric_trust()',
    shape: [
      [42, 68],
      [108, 68],
      [78, 150],
      [180, 116],
      [238, 54],
      [300, 150],
    ],
    clean: [
      [54, 150],
      [116, 96],
      [178, 150],
      [178, 64],
      [240, 96],
      [302, 150],
    ],
  },
  {
    id: 'migration',
    label: 'Pipeline migration',
    icon: GitBranch,
    pain: 'Logic is trapped in legacy tools, visual flows, one-off SQL, and tribal knowledge.',
    headline: 'Extract legacy logic into tested warehouse-first systems.',
    response: 'Argo translates transformation logic, validates outputs, and creates migration paths your team can maintain.',
    days: ['Flow inventory', 'SQL translation', 'Output parity', 'dbt-ready model'],
    metrics: ['6 systems mapped', '99.7% uptime path', 'dbt-ready transformations'],
    command: 'transmute_magic_etl()',
    shape: [
      [40, 162],
      [88, 56],
      [138, 138],
      [186, 46],
      [236, 160],
      [302, 82],
    ],
    clean: [
      [42, 112],
      [94, 112],
      [146, 112],
      [198, 112],
      [250, 112],
      [302, 112],
    ],
  },
  {
    id: 'aiops',
    label: 'AI ops layer',
    icon: Sparkles,
    pain: 'Manual review, triage, classification, and repetitive analysis eat the team alive.',
    headline: 'Add AI where it creates governed operational leverage.',
    response: 'Argo designs assistant workflows with review loops, evaluation criteria, audit trails, and throughput measures.',
    days: ['Workflow map', 'Human review', 'Eval harness', 'Agent rollout'],
    metrics: ['1,284 agent tasks', '49 hrs/week reduced', 'Audit trail active'],
    command: 'deploy_agentic_flow()',
    shape: [
      [48, 78],
      [94, 164],
      [144, 56],
      [196, 184],
      [244, 76],
      [310, 146],
    ],
    clean: [
      [54, 152],
      [104, 108],
      [154, 78],
      [206, 78],
      [256, 108],
      [306, 152],
    ],
  },
];

const links = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 4],
  [4, 5],
  [2, 4],
];

function BriefConstellation({ brief }) {
  const reducedMotion = useReducedMotion();
  const points = brief.clean;

  return (
    <svg className="h-72 w-full" viewBox="0 0 360 240" aria-hidden="true">
      <defs>
        <radialGradient id={`brief-glow-${brief.id}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="#F3EA2A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#020817" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle
        cx="180"
        cy="122"
        r="82"
        fill={`url(#brief-glow-${brief.id})`}
        initial={{ opacity: 0, scale: 0.72 }}
        animate={{ opacity: 0.78, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.6 }}
      />
      {links.map(([from, to], index) => (
        <motion.line
          key={`${brief.id}-${from}-${to}`}
          x1={points[from][0]}
          y1={points[from][1]}
          x2={points[to][0]}
          y2={points[to][1]}
          stroke="rgba(131,212,224,0.58)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: index * 0.08, duration: reducedMotion ? 0 : 0.58 }}
        />
      ))}
      {brief.shape.map(([x, y], index) => {
        const [targetX, targetY] = brief.clean[index];
        return (
          <motion.g
            key={`${brief.id}-${index}`}
            initial={{ x, y, opacity: 0.78 }}
            animate={{ x: targetX, y: targetY, opacity: 1 }}
            transition={{ delay: index * 0.04, type: reducedMotion ? false : 'spring', stiffness: 64, damping: 18 }}
          >
            <circle r={index === 3 ? 18 : 14} fill="rgba(131,212,224,0.16)" stroke={index === 3 ? '#F3EA2A' : '#83D4E0'} strokeWidth="2" />
            <circle r="4" fill="#F3EA2A" />
          </motion.g>
        );
      })}
      <motion.text
        x="180"
        y="126"
        textAnchor="middle"
        fill="#F3EA2A"
        fontSize="12"
        fontFamily="IBM Plex Mono"
        fontWeight="700"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        ARGO
      </motion.text>
    </svg>
  );
}

export default function SignalBrief() {
  const [selectedId, setSelectedId] = useState(briefs[0].id);
  const selected = useMemo(() => briefs.find((brief) => brief.id === selectedId) || briefs[0], [selectedId]);
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="signal-brief"
      eyebrow="00 / Signal Brief"
      title="Choose the mess. See the mission."
      copy="Modern buyers expect the site to adapt. Pick the signal your team is fighting and the engine shows a practical Argo playbook."
      className="border-y border-cyan-200/8 bg-[linear-gradient(180deg,rgba(2,8,23,0.5),rgba(7,27,58,0.28),rgba(2,8,23,0.5))]"
    >
      <div className="mt-14 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="grid gap-3">
          {briefs.map((brief, index) => {
            const Icon = brief.icon;
            const active = selected.id === brief.id;
            return (
              <motion.button
                key={brief.id}
                type="button"
                onClick={() => setSelectedId(brief.id)}
                initial={{ opacity: 0, x: reducedMotion ? 0 : -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-120px' }}
                transition={{ delay: index * 0.07, duration: 0.45 }}
                className={`rounded-sm border p-4 text-left transition ${
                  active
                    ? 'border-argo-yellow/56 bg-argo-yellow/10 shadow-yellow'
                    : 'border-cyan-200/12 bg-cyan-100/5 hover:border-cyan-200/32'
                }`}
                aria-pressed={active}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 font-display text-lg font-bold text-white">
                    <span className={`flex h-10 w-10 items-center justify-center border ${active ? 'border-argo-yellow/48 text-argo-yellow' : 'border-cyan-200/20 text-argo-cyan'}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {brief.label}
                  </span>
                  <CircleDot className={`h-5 w-5 ${active ? 'text-argo-yellow' : 'text-argo-muted'}`} aria-hidden="true" />
                </div>
                <p className="mt-3 text-sm leading-6 text-argo-muted">{brief.pain}</p>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={selected.id}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -12 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="glassy angular-panel overflow-hidden rounded-sm p-5 sm:p-7"
          >
            <div className="grid gap-7 xl:grid-cols-[1fr_0.95fr]">
              <div>
                <p className="mb-4 inline-flex border border-argo-yellow/24 bg-argo-yellow/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em] text-argo-yellow">
                  {selected.command}
                </p>
                <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                  {selected.headline}
                </h3>
                <p className="mt-5 text-base leading-7 text-slate-200">{selected.response}</p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {selected.days.map((day, index) => (
                    <div key={day} className="border border-cyan-200/12 bg-cyan-100/5 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-argo-muted">
                        Day {String((index + 1) * 7).padStart(2, '0')}
                      </p>
                      <p className="mt-2 flex items-center gap-2 font-semibold text-white">
                        <CheckCircle2 className="h-4 w-4 text-argo-green" aria-hidden="true" />
                        {day}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-sm border border-cyan-200/12 bg-[#031126]/68 p-4">
                <BriefConstellation brief={selected} />
                <div className="grid gap-2">
                  {selected.metrics.map((metric) => (
                    <div key={metric} className="flex items-center justify-between gap-4 border border-white/8 bg-white/[0.03] px-3 py-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-argo-muted">proof signal</span>
                      <span className="text-sm font-bold text-white">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 border-t border-cyan-200/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-argo-cyan">
                Declared context, not creepy personalization.
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-argo-yellow/40 bg-argo-yellow/10 px-4 py-3 text-sm font-bold text-argo-yellow transition hover:bg-argo-yellow hover:text-[#061126]"
              >
                Run this playbook
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
