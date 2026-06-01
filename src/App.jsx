import { useEffect } from 'react';
import PremiumAtmosphere from './components/PremiumAtmosphere.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import EnginePipeline from './components/EnginePipeline.jsx';
import Spellbook from './components/Spellbook.jsx';
import MissionControl from './components/MissionControl.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let timeoutId;
    let snapTimeoutId;
    let snapReleaseId;
    let snapping = false;

    const scrollToHash = (behavior = 'auto') => {
      const targetId = window.location.hash.replace('#', '');
      if (!targetId) return false;

      const target = document.getElementById(decodeURIComponent(targetId));
      if (!target) return false;

      const top = Math.max(target.getBoundingClientRect().top + window.scrollY, 0);

      if (behavior === 'smooth') {
        window.scrollTo({ top, left: 0, behavior: 'smooth' });
      } else {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        window.scrollTo({ top, left: 0, behavior: 'auto' });
        window.requestAnimationFrame(() => {
          root.style.scrollBehavior = previousScrollBehavior;
        });
      }
      return true;
    };

    const settleScroll = () => {
      if (window.location.hash) {
        scrollToHash();
        return;
      }
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    timeoutId = window.setTimeout(settleScroll, 80);

    const onHashChange = () => {
      window.setTimeout(() => scrollToHash('smooth'), 0);
    };

    const snapToSection = () => {
      if (snapping || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!window.matchMedia('(min-width: 768px)').matches) return;

      const sections = Array.from(document.querySelectorAll('main > section[id]'));
      if (!sections.length) return;

      const currentY = window.scrollY;
      const nearest = sections
        .map((section) => ({
          section,
          top: Math.max(section.getBoundingClientRect().top + currentY, 0),
        }))
        .reduce((best, item) => {
          const bestDistance = Math.abs(best.top - currentY);
          const itemDistance = Math.abs(item.top - currentY);
          return itemDistance < bestDistance ? item : best;
        });

      if (Math.abs(nearest.top - currentY) > window.innerHeight * 0.55) return;

      snapping = true;
      window.scrollTo({ top: nearest.top, left: 0, behavior: 'smooth' });
      window.clearTimeout(snapReleaseId);
      snapReleaseId = window.setTimeout(() => {
        snapping = false;
      }, 520);
    };

    const onScroll = () => {
      if (snapping) return;
      window.clearTimeout(snapTimeoutId);
      snapTimeoutId = window.setTimeout(snapToSection, 140);
    };

    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(snapTimeoutId);
      window.clearTimeout(snapReleaseId);
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="daylight min-h-screen overflow-x-hidden bg-argo-deep text-argo-white">
      <PremiumAtmosphere />
      <Navbar />
      <main>
        <Hero />
        <Spellbook />
        <EnginePipeline />
        <MissionControl />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
