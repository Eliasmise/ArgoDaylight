import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, RadioTower, ShieldAlert, ToggleLeft, ToggleRight } from 'lucide-react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const nodes = [
  { name: 'Domo', x: 16, y: 22, cleanX: 24, cleanY: 36, state: 'stale', fixed: 'fresh' },
  { name: 'Snowflake', x: 44, y: 13, cleanX: 42, cleanY: 23, fixed: 'trusted' },
  { name: 'BigQuery', x: 75, y: 22, cleanX: 62, cleanY: 23, state: 'unknown owner', fixed: 'owned' },
  { name: 'dbt', x: 31, y: 45, cleanX: 34, cleanY: 48, fixed: 'tested' },
  { name: 'Airflow', x: 60, y: 43, cleanX: 68, cleanY: 45, state: 'failed refresh', fixed: 'monitored' },
  { name: 'NetSuite', x: 13, y: 66, cleanX: 24, cleanY: 62, state: 'manual step', fixed: 'ingested' },
  { name: 'HubSpot', x: 41, y: 74, cleanX: 39, cleanY: 72, state: 'duplicated', fixed: 'deduped' },
  { name: 'Salesforce', x: 76, y: 68, cleanX: 56, cleanY: 72, fixed: 'synced' },
  { name: 'Spreadsheets', x: 78, y: 48, cleanX: 73, cleanY: 62, state: 'broken lineage', fixed: 'lineage clear' },
  { name: 'APIs', x: 52, y: 88, cleanX: 74, cleanY: 82, fixed: 'observed' },
  { name: 'Manual Reports', x: 24, y: 88, cleanX: 36, cleanY: 88, state: 'manual step', fixed: 'automated' },
  { name: 'Executive Dashboards', x: 68, y: 85, cleanX: 70, cleanY: 35, state: 'stale', fixed: 'decision-ready' },
];

const lines = [
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 8],
  [5, 10],
  [6, 9],
  [7, 11],
  [8, 11],
  [9, 11],
  [2, 8],
  [0, 10],
];

const problems = [
  {
    title: 'Pipelines drift',
    copy: 'Refreshes fail, logic changes, and nobody knows until decisions are affected.',
    solvedTitle: 'Pipelines stabilize',
    solvedCopy: 'Freshness checks, ownership, and alerts make failures visible before decisions drift.',
  },
  {
    title: 'Dashboards lose trust',
    copy: 'Metrics disagree, definitions spread, and leadership stops believing the numbers.',
    solvedTitle: 'Dashboards regain trust',
    solvedCopy: 'Definitions align, lineage is visible, and executives know which numbers are governed.',
  },
  {
    title: 'Manual work scales badly',
    copy: 'Teams spend hours reconciling data instead of improving the business.',
    solvedTitle: 'Manual work becomes signal',
    solvedCopy: 'Recurring reconciliation turns into monitored workflows, cleanup queues, and automation.',
  },
];

function getNodePoint(node, stabilized) {
  return {
    x: stabilized ? node.cleanX : node.x,
    y: stabilized ? node.cleanY : node.y,
  };
}

function getFloatOffset(index, time) {
  const phase = time * 0.001;
  const xAmplitude = 0.75 + (index % 4) * 0.18;
  const yAmplitude = 0.62 + (index % 3) * 0.16;

  return {
    x: Math.sin(phase * (0.54 + index * 0.013) + index * 1.7) * xAmplitude,
    y: Math.cos(phase * (0.48 + index * 0.011) + index * 1.3) * yAmplitude,
  };
}

function useFloatingNodePositions(stabilized, active, reducedMotion) {
  const [positions, setPositions] = useState(() => nodes.map((node) => getNodePoint(node, false)));
  const positionsRef = useRef(positions);

  useEffect(() => {
    positionsRef.current = positions;
  }, [positions]);

  useEffect(() => {
    if (reducedMotion || !active) {
      const staticPositions = nodes.map((node) => getNodePoint(node, stabilized));
      positionsRef.current = staticPositions;
      setPositions(staticPositions);
      return undefined;
    }

    let frameId;
    let lastCommit = 0;

    const tick = (time) => {
      const next = positionsRef.current.map((position, index) => {
        const base = getNodePoint(nodes[index], stabilized);
        const offset = getFloatOffset(index, time);
        const targetX = base.x + offset.x;
        const targetY = base.y + offset.y;

        return {
          x: position.x + (targetX - position.x) * 0.12,
          y: position.y + (targetY - position.y) * 0.12,
        };
      });

      positionsRef.current = next;
      if (time - lastCommit > 33) {
        setPositions(next);
        lastCommit = time;
      }
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, reducedMotion, stabilized]);

  return positions;
}

export default function ChaosMap() {
  const [stabilized, setStabilized] = useState(false);
  const mapRef = useRef(null);
  const inView = useInView(mapRef, { once: true, margin: '-160px' });
  const reducedMotion = useReducedMotion();
  const toggleSignal = () => setStabilized((current) => !current);
  const floatingNodes = useFloatingNodePositions(stabilized, inView, reducedMotion);

  return (
    <SectionWrapper
      id="chaos-map"
      eyebrow="01 / Signal loss"
      title="Disconnected data creates invisible risk."
      copy="Most teams do not have a dashboard problem. They have a trust problem: stale pipelines, duplicated records, unclear lineage, manual reporting, and systems that do not agree."
      className="border-y border-cyan-200/8"
    >
      <div className="mt-14 grid items-start gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="grid gap-4">
          <motion.div
            ref={mapRef}
            role="button"
            tabIndex={0}
            aria-pressed={stabilized}
            aria-label={stabilized ? 'Show disconnected data risk' : 'Run Argo Signal to stabilize disconnected data'}
            onClick={toggleSignal}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleSignal();
              }
            }}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className={`glassy angular-panel relative min-h-[540px] cursor-pointer overflow-hidden rounded-sm p-5 text-left outline-none transition hover:border-argo-yellow/36 focus-visible:border-argo-yellow/70 ${
              stabilized ? 'border-argo-green/30 shadow-[0_0_70px_rgba(112,242,182,0.12)]' : ''
            }`}
          >
            <div className="scan-sweep" />
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {lines.map(([from, to], index) => {
                const a = nodes[from];
                const b = nodes[to];
                const aPoint = floatingNodes[from];
                const bPoint = floatingNodes[to];
                const broken = a.state || b.state;
                return (
                  <motion.line
                    key={`${from}-${to}`}
                    className={stabilized ? 'premium-route' : undefined}
                    x1={aPoint.x}
                    y1={aPoint.y}
                    x2={bPoint.x}
                    y2={bPoint.y}
                    initial={{
                      pathLength: 0,
                      opacity: 0,
                    }}
                    animate={
                      inView
                      ? {
                            pathLength: 1,
                            opacity: 1,
                          }
                        : {}
                    }
                    stroke={stabilized ? 'rgba(131,212,224,0.64)' : broken ? 'rgba(255,107,154,0.46)' : 'rgba(131,212,224,0.34)'}
                    strokeWidth={stabilized ? 0.28 : broken ? 0.22 : 0.18}
                    strokeDasharray={stabilized ? '0' : broken ? '1.3 1.3' : '0'}
                    transition={{ delay: 0.03 * index, duration: 0.65 }}
                    style={!stabilized && broken ? { animation: 'flickerLine 2.8s ease-in-out infinite' } : undefined}
                  />
                );
              })}
              {stabilized && (
                <>
                  {nodes.map((node, index) => (
                    <motion.line
                      key={`argo-core-${node.name}`}
                      className="premium-route"
                      x1="50"
                      y1="55"
                      x2={floatingNodes[index].x}
                      y2={floatingNodes[index].y}
                      stroke="rgba(243,234,42,0.22)"
                      strokeWidth="0.16"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.18 + index * 0.035, duration: 0.55 }}
                    />
                  ))}
                </>
              )}
              <motion.line
                x1="2"
                y1="4"
                x2="98"
                y2="96"
                stroke={stabilized ? 'rgba(112,242,182,0.84)' : 'rgba(243,234,42,0.72)'}
                strokeWidth="0.32"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={inView ? { pathLength: 1, opacity: [0, 1, 0.48] } : {}}
                transition={{ delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <div className="absolute left-5 right-5 top-5 z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] ${stabilized ? 'text-argo-green' : 'text-argo-yellow'}`}>
                {stabilized ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <RadioTower className="h-4 w-4" aria-hidden="true" />}
                {stabilized ? 'Argo Signal stable' : 'Argo Signal initializing'}
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-sm border border-cyan-200/18 bg-cyan-100/6 px-3 py-2 font-mono text-xs uppercase tracking-[0.15em] text-argo-cyan">
                {stabilized ? <ToggleRight className="h-5 w-5 text-argo-green" aria-hidden="true" /> : <ToggleLeft className="h-5 w-5" aria-hidden="true" />}
                {stabilized ? 'After Argo' : 'Before Argo'}
              </span>
            </div>

            {stabilized && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="premium-breathe pointer-events-none absolute left-1/2 top-[55%] z-30 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-argo-yellow/80 bg-[#061831]/94 text-center font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-argo-yellow shadow-yellow"
              >
                Argo
              </motion.div>
            )}

            {nodes.map((node, index) => (
              <motion.div
                key={node.name}
                className={`absolute z-10 rounded-sm border px-3 py-2 ${
                  node.name === 'Executive Dashboards' ? 'w-[172px]' : 'min-w-[112px]'
                } ${
                  stabilized
                    ? 'border-argo-green/42 bg-argo-green/10'
                    : node.state
                    ? 'border-argo-rose/42 bg-argo-rose/10'
                    : 'border-cyan-200/22 bg-cyan-100/8'
                }`}
                style={{
                  left: `${floatingNodes[index].x}%`,
                  top: `${floatingNodes[index].y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ opacity: 0 }}
                animate={
                  inView
                    ? {
                        opacity: 1,
                      }
                    : {}
                }
                transition={{ delay: 0.02 * index, duration: 0.4 }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      stabilized
                        ? 'bg-argo-green shadow-[0_0_14px_rgba(112,242,182,0.9)]'
                        : node.state
                        ? 'bg-argo-rose shadow-[0_0_14px_rgba(255,107,154,0.9)]'
                        : 'bg-argo-cyan shadow-[0_0_14px_rgba(131,212,224,0.9)]'
                    }`}
                  />
                  <p
                    className={`font-display text-sm font-bold text-white ${
                      node.name === 'Executive Dashboards' ? 'leading-tight' : 'whitespace-nowrap'
                    }`}
                  >
                    {node.name}
                  </p>
                </div>
                {(node.state || stabilized) && (
                  <p
                    className={`mt-1 flex items-center gap-1 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] ${
                      stabilized ? 'text-argo-green' : 'text-argo-rose'
                    }`}
                  >
                    {stabilized ? <CheckCircle2 className="h-3 w-3" aria-hidden="true" /> : <AlertTriangle className="h-3 w-3" aria-hidden="true" />}
                    {stabilized ? node.fixed : node.state}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            key={stabilized ? 'stable-copy' : 'chaos-copy'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glassy rounded-sm p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-argo-muted">
              {stabilized ? 'trusted operating state' : 'click map to run the signal'}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-200">
              {stabilized
                ? 'Argo connects ownership, freshness, lineage, monitoring, and reporting into one governed operating map.'
                : 'The same systems are present, but the relationships are brittle, noisy, and hard to trust.'}
            </p>
          </motion.div>
        </div>

        <div className="grid gap-4">
          {problems.map((problem, index) => (
            <motion.article
              key={`${problem.title}-${stabilized}`}
              initial={{ opacity: 0, x: reducedMotion ? 0 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ delay: index * 0.12, duration: 0.58 }}
              className={`glassy rounded-sm p-6 transition ${stabilized ? 'border-argo-green/24 bg-argo-green/8' : ''}`}
            >
              <div
                className={`mb-4 flex h-11 w-11 items-center justify-center border ${
                  stabilized
                    ? 'border-argo-green/32 bg-argo-green/10 text-argo-green'
                    : 'border-argo-yellow/28 bg-argo-yellow/8 text-argo-yellow'
                }`}
              >
                {stabilized ? <CheckCircle2 className="h-5 w-5" aria-hidden="true" /> : <ShieldAlert className="h-5 w-5" aria-hidden="true" />}
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {stabilized ? problem.solvedTitle : problem.title}
              </h3>
              <p className="mt-3 leading-7 text-argo-muted">{stabilized ? problem.solvedCopy : problem.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
