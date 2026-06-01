import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const navItems = [
  { label: 'Home', href: '#signal' },
  { label: 'Services', href: '#services' },
  { label: 'Engine', href: '#engine' },
  { label: 'Control', href: '#mission-control' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [active, setActive] = useState('signal');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: [0.1, 0.24, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-sm border border-cyan-200/30 bg-white/76 px-4 py-3 shadow-xl shadow-sky-900/8 backdrop-blur-xl"
        aria-label="Primary navigation"
      >
        <a href="#signal" className="group flex items-center gap-3">
          <span className="premium-breathe relative h-9 w-9 shrink-0 border border-argo-yellow/60 bg-argo-yellow/8 shadow-yellow">
            <span className="absolute inset-[7px] border-l-2 border-r-2 border-t-2 border-argo-yellow/90" />
            <span className="absolute bottom-[7px] left-[10px] right-[10px] h-0.5 bg-argo-cyan" />
          </span>
          <span>
            <span className="block font-display text-sm font-bold uppercase tracking-[0.18em] text-argo-white">
              Argo Analytics
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.24em] text-argo-muted sm:block">
              Daylight data systems
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const id = item.href.replace('#', '');
            const selected = active === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-sm px-3 py-2 text-sm font-semibold transition-colors ${
                  selected ? 'text-argo-yellow' : 'text-argo-muted hover:text-argo-white'
                }`}
              >
                {item.label}
                {selected && (
                  <motion.span
                    layoutId="activeNav"
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-argo-yellow shadow-[0_0_16px_rgba(243,234,42,0.85)]"
                  />
                )}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="yellow-button inline-flex shrink-0 items-center justify-center rounded-sm px-4 py-2.5 text-sm font-extrabold"
        >
          Start
        </a>
      </nav>
    </motion.header>
  );
}
