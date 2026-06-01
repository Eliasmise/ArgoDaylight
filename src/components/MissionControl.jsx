import { useMemo, useRef, useState } from 'react';
import { Activity, AlertCircle, CheckCircle2, Cpu, Radio, RotateCw, ShieldCheck } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';
import MetricCard from './MetricCard.jsx';

const baseLogs = [
  '[09:41] stale dashboard cluster',
  '[09:42] upstream lineage traced',
  '[09:43] failed transform found',
  '[09:44] governance pattern applied',
  '[09:45] trust score +18%',
];

const resolvedLogs = [
  '[09:46] cleanup queued',
  '[09:47] lineage restored',
  '[09:48] freshness armed',
  '[09:49] executive view trusted',
];

export default function MissionControl() {
  const [resolved, setResolved] = useState(false);
  const dashboardRef = useRef(null);
  const active = useInView(dashboardRef, { once: true, margin: '-160px' });
  const reducedMotion = useReducedMotion();

  const metrics = useMemo(
    () => [
      {
        label: 'Data Health',
        value: resolved ? 98 : 94,
        suffix: '%',
        trend: resolved ? '+4 repaired' : 'rising',
        tone: 'green',
      },
      {
        label: 'Pipeline Uptime',
        value: resolved ? 99.9 : 99.7,
        suffix: '%',
        decimals: 1,
        trend: 'monitored',
        tone: 'cyan',
      },
      {
        label: 'Stale Assets Found',
        value: resolved ? 184 : 317,
        trend: resolved ? '133 cleared' : 'queue forming',
        tone: resolved ? 'yellow' : 'rose',
      },
      {
        label: 'Manual Hours Reduced',
        value: resolved ? 49 : 42,
        suffix: ' hrs/wk',
        trend: 'automation',
        tone: 'yellow',
      },
      {
        label: 'Governance Coverage',
        value: resolved ? 87 : 81,
        suffix: '%',
        trend: 'owners linked',
        tone: 'green',
      },
      {
        label: 'AI Agent Tasks',
        value: resolved ? 1460 : 1284,
        trend: 'review loops',
        tone: 'cyan',
      },
    ],
    [resolved],
  );

  const logs = resolved ? [...baseLogs, ...resolvedLogs] : baseLogs;

  return (
    <SectionWrapper
      id="mission-control"
      eyebrow="03 / Control"
      title="Signals, not noise."
      copy="Health, freshness, lineage, ownership."
      className="border-y border-cyan-200/8"
    >
      <motion.div
        ref={dashboardRef}
        initial={{ opacity: 0, y: reducedMotion ? 0 : 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-140px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="glassy angular-panel relative mt-14 overflow-hidden rounded-sm p-4 sm:p-6"
      >
        <div className="scan-sweep" />
        <div className="relative z-10 flex flex-col gap-4 border-b border-cyan-200/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-argo-yellow">live surface</p>
            <h3 className="mt-2 font-display text-3xl font-bold text-argo-white">Trust telemetry</h3>
          </div>
          <button
            type="button"
            onClick={() => setResolved(true)}
            className={`inline-flex items-center justify-center gap-2 rounded-sm px-5 py-3 font-bold transition ${
              resolved
                ? 'border border-argo-green/40 bg-argo-green/12 text-argo-green'
                : 'yellow-button'
            }`}
          >
            {resolved ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : <RotateCw className="h-5 w-5" aria-hidden="true" />}
            {resolved ? 'Resolved' : 'Resolve'}
          </button>
        </div>

        <div className="relative z-10 mt-6 grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {metrics.map((metric, index) => (
              <MetricCard key={metric.label} active={active} delay={index * 0.06} {...metric} />
            ))}
          </div>

          <div className="grid gap-4">
            <div className="rounded-sm border border-cyan-200/24 bg-white/68 p-5">
              <div className="mb-4 flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-argo-muted">freshness</p>
                <span className="flex items-center gap-2 text-sm font-semibold text-argo-green">
                  <span className="h-2.5 w-2.5 rounded-full bg-argo-green shadow-[0_0_16px_rgba(112,242,182,0.9)]" />
                  Live
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  ['Domo', resolved ? 'clear' : 'warn'],
                  ['Warehouse', 'clear'],
                  ['AI Ops', 'clear'],
                ].map(([label, state]) => (
                  <div key={label} className="border border-white/8 bg-white/[0.03] p-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-argo-muted">{label}</p>
                    <p className={`mt-3 flex items-center gap-2 text-sm font-bold ${state === 'clear' ? 'text-argo-green' : 'text-argo-rose'}`}>
                      {state === 'clear' ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
                      {state}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[250px] overflow-hidden rounded-sm border border-cyan-200/24 bg-white/68 p-5">
              <div className="mb-4 flex items-center gap-2">
                <Radio className="h-4 w-4 text-argo-yellow" aria-hidden="true" />
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-argo-muted">lineage coverage</p>
              </div>
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 420 250" aria-hidden="true">
                {[
                  [70, 66, 182, 110],
                  [182, 110, 286, 70],
                  [182, 110, 320, 170],
                  [70, 182, 182, 110],
                  [320, 170, 360, 86],
                ].map(([x1, y1, x2, y2], index) => (
                  <motion.line
                    key={`${x1}-${y1}-${x2}-${y2}-${index}`}
                    className={resolved ? 'premium-route' : undefined}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={resolved || index !== 2 ? 'rgba(63,145,160,0.48)' : 'rgba(199,92,117,0.62)'}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={resolved ? '0' : index === 2 ? '6 8' : '0'}
                    initial={{ pathLength: 0 }}
                    animate={active ? { pathLength: 1 } : {}}
                    transition={{ delay: 0.15 * index, duration: 0.8 }}
                  />
                ))}
                {[
                  [70, 66, 'Sources'],
                  [182, 110, 'Models'],
                  [286, 70, 'Dashboards'],
                  [70, 182, 'APIs'],
                  [320, 170, resolved ? 'Trusted' : 'Stale'],
                  [360, 86, 'AI Ops'],
                ].map(([x, y, label]) => (
                  <g key={label}>
                    <circle cx={x} cy={y} r="19" fill={label === 'Stale' ? 'rgba(199,92,117,0.18)' : 'rgba(63,145,160,0.16)'} stroke={label === 'Stale' ? '#C75C75' : '#3F91A0'} />
                    <circle cx={x} cy={y} r="4" fill={label === 'Stale' ? '#C75C75' : '#B98D16'} />
                    <text x={x} y={y + 37} textAnchor="middle" fill="#102A43" fontSize="11" fontFamily="IBM Plex Mono">
                      {label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-4 grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-sm border border-cyan-200/24 bg-white/68 p-5">
            <div className="mb-5 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-argo-green" aria-hidden="true" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-argo-muted">open alerts</p>
            </div>
            {[
              ['Dataflow stalled', resolved ? 'closed' : 'active'],
              ['Owner missing', resolved ? 'queued' : 'active'],
              ['Cost anomaly', 'watching'],
            ].map(([label, state]) => (
              <div key={label} className="mb-3 flex items-center justify-between border border-white/8 bg-white/[0.03] px-3 py-3 last:mb-0">
                <span className="text-sm text-argo-muted">{label}</span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                    state === 'active' ? 'text-argo-rose' : state === 'closed' ? 'text-argo-green' : 'text-argo-yellow'
                  }`}
                >
                  {state}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-sm border border-cyan-200/24 bg-white/72 p-5 font-mono text-xs leading-6 text-argo-muted">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-cyan-200/10 pb-3">
              <span className="flex items-center gap-2 uppercase tracking-[0.22em] text-argo-muted">
                <Cpu className="h-4 w-4 text-argo-cyan" aria-hidden="true" />
                log
              </span>
              <span className="text-argo-yellow">streaming</span>
            </div>
            <div className="max-h-[202px] overflow-hidden">
              {logs.map((line, index) => (
                <motion.p
                  key={`${line}-${index}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.055, duration: 0.3 }}
                  className={line.includes('improved') || line.includes('restored') || line.includes('trusted') ? 'text-argo-green' : ''}
                >
                  {line}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </SectionWrapper>
  );
}
