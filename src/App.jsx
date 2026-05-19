import { useEffect } from 'react';
import PremiumAtmosphere from './components/PremiumAtmosphere.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import SignalBrief from './components/SignalBrief.jsx';
import ChaosMap from './components/ChaosMap.jsx';
import EnginePipeline from './components/EnginePipeline.jsx';
import Spellbook from './components/Spellbook.jsx';
import MissionControl from './components/MissionControl.jsx';
import CaseMissions from './components/CaseMissions.jsx';
import Philosophy from './components/Philosophy.jsx';
import FinalCTA from './components/FinalCTA.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    let timeoutId;

    const scrollToHash = (behavior = 'auto') => {
      const targetId = window.location.hash.replace('#', '');
      if (!targetId) return false;

      const target = document.getElementById(decodeURIComponent(targetId));
      if (!target) return false;

      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 132;
      const top = Math.max(target.getBoundingClientRect().top + window.scrollY - offset, 0);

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

    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-argo-deep text-argo-white">
      <PremiumAtmosphere />
      <Navbar />
      <main>
        <Hero />
        <SignalBrief />
        <ChaosMap />
        <EnginePipeline />
        <Spellbook />
        <MissionControl />
        <CaseMissions />
        <Philosophy />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
