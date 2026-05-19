import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SectionWrapper from './SectionWrapper.jsx';

const principles = [
  'Craft over shortcuts',
  'Clarity over noise',
  'Systems over one-off fixes',
  'Trust over dashboard volume',
  'AI as leverage, not theater',
];

const roles = [
  {
    name: 'Data Architect',
    x: 48,
    y: 2,
    copy: 'Turns messy domains into structures that can survive growth.',
  },
  {
    name: 'Analytics Engineer',
    x: 82,
    y: 20,
    copy: 'Builds models, tests, and transformation logic behind trusted metrics.',
  },
  {
    name: 'BI Builder',
    x: 82,
    y: 66,
    copy: 'Makes reporting usable, fast, and decision-ready.',
  },
  {
    name: 'AI Workflow Builder',
    x: 48,
    y: 84,
    copy: 'Adds automation where it reduces real operational drag.',
  },
  {
    name: 'Delivery Lead',
    x: 13,
    y: 66,
    copy: 'Keeps the mission moving, visible, and accountable.',
  },
  {
    name: 'Client Partner',
    x: 13,
    y: 20,
    copy: 'Connects the system work to the business reality.',
  },
];

export default function Philosophy() {
  const [activeRole, setActiveRole] = useState(roles[0]);
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper
      id="philosophy"
      eyebrow="06 / Crew"
      title="Not ticket takers. System builders."
      copy="Argo works like an embedded data crew: architects, engineers, analysts, product thinkers, and AI builders who care about the craft behind the output."
      className="bg-[radial-gradient(circle_at_50%_50%,rgba(67,133,140,0.14),transparent_32rem)]"
    >
      <div className="mt-14 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="grid gap-3">
          {principles.map((principle, index) => (
            <motion.div
              key={principle}
              initial={{ opacity: 0, x: reducedMotion ? 0 : -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="flex items-center gap-4 border border-cyan-200/12 bg-cyan-100/5 px-4 py-4"
            >
              <span className="font-mono text-xs text-argo-yellow">{String(index + 1).padStart(2, '0')}</span>
              <span className="font-display text-xl font-bold text-white">{principle}</span>
            </motion.div>
          ))}
        </div>

        <div className="relative mx-auto h-[560px] w-full max-w-[600px]">
          <div className={reducedMotion ? 'absolute inset-0' : 'orbit-assembly absolute inset-0'}>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 560" aria-hidden="true">
              <circle cx="300" cy="280" r="188" fill="none" stroke="rgba(131,212,224,0.12)" strokeWidth="1" />
              <circle cx="300" cy="280" r="122" fill="none" stroke="rgba(243,234,42,0.13)" strokeWidth="1" />
              {roles.map((role) => (
                <motion.line
                  key={role.name}
                  x1="300"
                  y1="280"
                  x2={(role.x / 100) * 600}
                  y2={(role.y / 100) * 560}
                  stroke={activeRole.name === role.name ? 'rgba(243,234,42,0.72)' : 'rgba(131,212,224,0.22)'}
                  strokeWidth={activeRole.name === role.name ? 2 : 1}
                  animate={{ opacity: activeRole.name === role.name ? [0.6, 1, 0.6] : 0.5 }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                />
              ))}
            </svg>

            {roles.map((role) => (
              <div
                key={role.name}
                className="absolute z-20"
                style={{
                  left: `${role.x}%`,
                  top: `${role.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <button
                  type="button"
                  onMouseEnter={() => setActiveRole(role)}
                  onFocus={() => setActiveRole(role)}
                  className={`${reducedMotion ? '' : 'orbit-node-label'} max-w-[150px] rounded-sm border px-3 py-3 text-center text-sm font-bold transition ${
                    activeRole.name === role.name
                      ? 'border-argo-yellow/60 bg-argo-yellow/12 text-argo-yellow shadow-yellow'
                      : 'border-cyan-200/18 bg-[#061831]/88 text-white hover:border-argo-yellow/42'
                  }`}
                >
                  {role.name}
                </button>
              </div>
            ))}
          </div>

          <div className="absolute left-1/2 top-1/2 z-10 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center border border-argo-yellow/34 bg-argo-yellow/8 p-4 text-center shadow-yellow">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-argo-yellow">client problem</p>
            <p className="mt-3 font-display text-xl font-bold leading-tight text-white">Messy signal to trusted system</p>
          </div>

          <motion.div
            key={activeRole.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-0 left-1/2 w-[min(100%,420px)] -translate-x-1/2 rounded-sm border border-cyan-200/14 bg-[#04152f]/90 p-5 text-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-argo-cyan">{activeRole.name}</p>
            <p className="mt-3 leading-7 text-slate-200">{activeRole.copy}</p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
