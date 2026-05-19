import { useState } from 'react';
import { ArrowRight, CheckCircle2, ToggleLeft, ToggleRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const missions = [
  {
    title: 'Mission: Domo Instance Rescue',
    before: 'Unused assets, stale dataflows, unclear ownership.',
    after: 'Governed instance, cleanup queue, lineage visibility, monitoring.',
    badge: 'governance',
    constellation: 'domo',
  },
  {
    title: 'Mission: Pipeline Migration',
    before: 'Logic trapped in legacy tools.',
    after: 'Warehouse-first models, dbt-ready transformations, validation checks.',
    badge: 'migration',
    constellation: 'migration',
  },
  {
    title: 'Mission: Executive Metric Trust',
    before: 'KPIs disagree across dashboards.',
    after: 'Aligned definitions, tested logic, decision-ready reporting.',
    badge: 'trust',
    constellation: 'trust',
  },
  {
    title: 'Mission: AI Operations Layer',
    before: 'Manual review, triage, and repetitive analysis.',
    after: 'AI-assisted workflows with human review, audit trails, and measurable throughput.',
    badge: 'AI ops',
    constellation: 'aiOps',
  },
];

const constellations = {
  domo: {
    before: {
      points: [
        [34, 44],
        [82, 152],
        [128, 74],
        [188, 166],
        [222, 52],
        [284, 132],
        [316, 78],
      ],
      links: [
        [0, 2],
        [2, 4],
        [1, 3],
        [3, 5],
        [4, 6],
      ],
    },
    after: {
      points: [
        [52, 154],
        [104, 102],
        [168, 142],
        [168, 64],
        [232, 102],
        [286, 154],
        [286, 58],
      ],
      links: [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4],
        [3, 4],
        [4, 5],
        [4, 6],
      ],
      core: 4,
    },
  },
  migration: {
    before: {
      points: [
        [42, 168],
        [82, 54],
        [132, 136],
        [178, 42],
        [224, 158],
        [278, 72],
        [316, 148],
      ],
      links: [
        [0, 2],
        [1, 4],
        [2, 5],
        [3, 4],
        [4, 6],
        [1, 6],
      ],
    },
    after: {
      points: [
        [42, 114],
        [88, 114],
        [136, 114],
        [184, 114],
        [232, 114],
        [280, 114],
        [318, 114],
      ],
      links: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [5, 6],
      ],
      core: 3,
    },
  },
  trust: {
    before: {
      points: [
        [56, 58],
        [116, 58],
        [76, 142],
        [174, 116],
        [232, 50],
        [286, 122],
        [236, 174],
      ],
      links: [
        [0, 1],
        [0, 2],
        [3, 4],
        [4, 5],
        [5, 6],
        [2, 6],
      ],
    },
    after: {
      points: [
        [56, 154],
        [112, 92],
        [168, 154],
        [168, 62],
        [224, 154],
        [280, 92],
        [304, 154],
      ],
      links: [
        [0, 1],
        [1, 2],
        [1, 3],
        [2, 4],
        [3, 5],
        [4, 5],
        [5, 6],
      ],
      core: 3,
    },
  },
  aiOps: {
    before: {
      points: [
        [42, 80],
        [92, 164],
        [132, 54],
        [190, 184],
        [236, 78],
        [286, 154],
        [318, 46],
      ],
      links: [
        [0, 3],
        [1, 4],
        [2, 5],
        [3, 6],
        [4, 5],
      ],
    },
    after: {
      points: [
        [52, 154],
        [102, 110],
        [152, 78],
        [204, 78],
        [254, 110],
        [304, 154],
        [178, 152],
      ],
      links: [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 4],
        [4, 5],
        [2, 6],
        [3, 6],
      ],
      core: 6,
    },
  },
};

function MiniMissionMap({ cleanMode, constellation }) {
  const map = constellations[constellation];
  const stage = cleanMode ? map.after : map.before;
  const points = stage.points;
  const links = stage.links;
  const core = stage.core;

  return (
    <svg className="h-52 w-full" viewBox="0 0 360 220" aria-hidden="true">
      <defs>
        <radialGradient id={`mission-glow-${constellation}`} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor={cleanMode ? '#70F2B6' : '#FF6B9A'} stopOpacity="0.42" />
          <stop offset="100%" stopColor="#020817" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.circle
        cx={core !== undefined ? points[core][0] : 180}
        cy={core !== undefined ? points[core][1] : 110}
        r={cleanMode ? 78 : 48}
        fill={`url(#mission-glow-${constellation})`}
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: cleanMode ? 0.8 : 0.42, scale: 1 }}
        transition={{ duration: 0.55 }}
      />
      {links.map(([from, to], index) => (
        <motion.line
          key={`${constellation}-${from}-${to}-${cleanMode}`}
          x1={points[from][0]}
          y1={points[from][1]}
          x2={points[to][0]}
          y2={points[to][1]}
          stroke={cleanMode ? 'rgba(131,212,224,0.62)' : 'rgba(255,107,154,0.56)'}
          strokeWidth="2"
          strokeDasharray={cleanMode ? '0' : '6 8'}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: index * 0.08, duration: 0.55 }}
        />
      ))}
      {points.map(([x, y], index) => (
        <motion.g
          key={`${constellation}-${index}`}
          initial={{ x, y }}
          animate={{ x, y }}
          transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        >
          <circle
            r={cleanMode ? (index === core ? 18 : 14) : 10 + ((index + constellation.length) % 3) * 4}
            fill={cleanMode ? 'rgba(131,212,224,0.16)' : 'rgba(255,107,154,0.13)'}
            stroke={cleanMode ? (index === core ? '#F3EA2A' : '#83D4E0') : index % 3 === 0 ? '#FF6B9A' : '#F3EA2A'}
            strokeWidth="2"
          />
          <circle r="4" fill={cleanMode ? '#F3EA2A' : '#F8FAFC'} />
        </motion.g>
      ))}
    </svg>
  );
}

export default function CaseMissions() {
  const [afterMap, setAfterMap] = useState(() => Object.fromEntries(missions.map((mission) => [mission.title, false])));
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="missions"
      eyebrow="05 / Missions"
      title="Real work. Mission format."
      copy="Every engagement starts with a messy signal. Argo turns it into a working system."
    >
      <div className="mt-14 grid gap-5 lg:grid-cols-2">
        {missions.map((mission, index) => {
          const after = afterMap[mission.title];
          return (
            <motion.article
              key={mission.title}
              initial={{ opacity: 0, y: reducedMotion ? 0 : 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ delay: index * 0.08, duration: 0.58 }}
              className="glassy angular-panel overflow-hidden rounded-sm p-5"
            >
              <div className="flex flex-col gap-4 border-b border-cyan-200/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="mb-3 inline-flex border border-argo-yellow/24 bg-argo-yellow/8 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-argo-yellow">
                    {mission.badge}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white">{mission.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setAfterMap((current) => ({
                      ...current,
                      [mission.title]: !current[mission.title],
                    }))
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-cyan-200/18 bg-cyan-100/6 px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-argo-cyan transition hover:border-argo-yellow/40 hover:text-argo-yellow"
                  aria-pressed={after}
                >
                  {after ? <ToggleRight className="h-5 w-5" aria-hidden="true" /> : <ToggleLeft className="h-5 w-5" aria-hidden="true" />}
                  {after ? 'After' : 'Before'}
                </button>
              </div>

              <MiniMissionMap cleanMode={after} constellation={mission.constellation} />

              <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
                <div className="border border-argo-rose/20 bg-argo-rose/8 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-argo-rose">Before</p>
                  <p className="mt-3 text-sm leading-6 text-slate-200">{mission.before}</p>
                </div>
                <ArrowRight className="mx-auto hidden h-6 w-6 text-argo-yellow sm:mt-8 sm:block" aria-hidden="true" />
                <div className="border border-argo-green/20 bg-argo-green/8 p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-argo-green">After</p>
                  <p className="mt-3 text-sm leading-6 text-slate-200">{mission.after}</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-mono uppercase tracking-[0.18em] text-argo-muted">
                    <CheckCircle2 className="h-4 w-4 text-argo-green" aria-hidden="true" />
                    mission progress
                  </span>
                  <span className={after ? 'text-argo-green' : 'text-argo-yellow'}>{after ? 'clear' : 'mapping'}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/8">
                  <motion.div
                    className="h-full bg-gradient-to-r from-argo-cyan via-argo-yellow to-argo-green"
                    animate={{ width: after ? '96%' : '48%' }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
