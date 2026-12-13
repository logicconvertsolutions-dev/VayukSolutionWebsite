import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import AutomationSpotlight from './components/AutomationSpotlight';
import AIEdge from './components/AIEdge';
import ROICalculator from './components/ROICalculator';
import PainPointAnalyzer from './components/PainPointAnalyzer';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsOfService from './components/TermsOfService';
import MissedCallOffer from './components/MissedCallOffer';
import IndustryGrid from './components/IndustryGrid';
import IndustryPage from './components/IndustryPage';
import { findIndustry } from './industries';

type View = 'home' | 'privacy' | 'terms';

// "#/privacy" and "#/terms" are pages; anything else ("", "#about", ...) is the home page.
// On the server (build-time prerender) there is no URL, so it renders the home page.
const viewFromHash = (): View => {
  const hash = typeof window === 'undefined' ? '' : window.location.hash;
  return hash === '#/privacy' ? 'privacy' : hash === '#/terms' ? 'terms' : 'home';
};

// path: the page's URL path. Passed in by the build-time prerender; in the browser it is read from the URL.
const App: React.FC<{ path?: string }> = ({ path }) => {
  const industry = findIndustry(path ?? (typeof window === 'undefined' ? '/' : window.location.pathname));
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [view, setView] = useState<View>(viewFromHash);
  const firstRender = useRef(true);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 800);
    const handleHash = () => setView(viewFromHash());
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHash);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHash);
    };
  }, []);

  // After switching pages, start at the top, or at the section a link pointed to
  // (e.g. "About" clicked on the privacy page). Same-page links scroll natively.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = view === 'home' && id && !id.startsWith('/') ? document.getElementById(id) : null;
    if (target) target.scrollIntoView({ behavior: 'instant' }); // smooth stops short while the page swaps
    else if (!firstRender.current) window.scrollTo(0, 0); // on load, keep the browser's restored position
    firstRender.current = false;
  }, [view]);

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      <Navbar currentView={industry ? 'industry' : view} />
      <main>
        {industry ? <IndustryPage industry={industry} /> : view === 'privacy' ? <PrivacyPolicy /> : view === 'terms' ? <TermsOfService /> : (
          <>
            <Hero />
            <AutomationSpotlight />
            <IndustryGrid />
            <MissedCallOffer />
            <Services />
            <About />
            <AIEdge />
            <ROICalculator />
            <PainPointAnalyzer />
            <Process />
            <Contact />
          </>
        )}
      </main>
      <Footer />

      {/* Back to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 z-[100] p-4 bg-brand text-white rounded-full shadow-2xl transition-all duration-500 hover:scale-110 active:scale-90 ${
          showBackToTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Back to top"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
};

export default App;
