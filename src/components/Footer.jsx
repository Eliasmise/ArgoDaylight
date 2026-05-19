const links = [
  { label: 'Signal', href: '#signal' },
  { label: 'Engine', href: '#engine' },
  { label: 'Spellbook', href: '#spellbook' },
  { label: 'Mission Control', href: '#mission-control' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-cyan-200/10 bg-[#020817] px-5 py-10 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold text-white">Argo Analytics</p>
          <p className="mt-2 text-sm text-argo-muted">Data engineering, BI, automation, and AI enablement.</p>
        </div>
        <nav className="flex flex-wrap gap-x-5 gap-y-3" aria-label="Footer navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-argo-muted transition hover:text-argo-yellow">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:interest@argoanalytics.ai"
          className="font-mono text-sm text-argo-cyan transition hover:text-argo-yellow"
        >
          interest@argoanalytics.ai
        </a>
      </div>
    </footer>
  );
}
