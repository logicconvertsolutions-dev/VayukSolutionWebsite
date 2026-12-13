import React from 'react';
import { BrandLogo } from './Navbar';
import { CONTACT_EMAIL, CONTACT_LOCATION } from '../constants';

const Footer: React.FC = () => {
  const footerLinks = [
    { name: 'About', id: 'about' },
    { name: 'Solutions', id: 'services' },
    { name: 'Missed Calls', id: 'offer' },
    { name: 'Industries', id: 'industries' },
    { name: 'Method', id: 'process' },
    { name: 'ROI Tool', id: 'roi-calculator' },
    { name: 'Free Audit', id: 'ai-optimizer' },
  ];

  return (
    <footer className="py-24 bg-accent text-white border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center gap-12 text-center">
          
          <div className="flex flex-col items-center gap-4">
            <a href="/#" aria-label="Home" className="transition-transform hover:scale-105 active:scale-95">
              <BrandLogo className="h-20" grayscale />
            </a>
            <div className="flex flex-col items-center leading-none mt-6">
              <span className="text-3xl font-heading font-bold tracking-tighter text-white uppercase">
                VAYUK <span className="text-brand">SOLUTIONS</span>
              </span>
              <span className="text-xs font-sans font-medium uppercase tracking-[0.5em] text-white/30 mt-2">
                Missed Calls · Websites · Automation
              </span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-[11px] font-sans font-bold text-white/40 uppercase tracking-[0.2em]">
            {footerLinks.map((link) => (
              <a 
                key={link.id}
                href={`/#${link.id}`} 
                className="hover:text-brand transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <address className="not-italic flex flex-col sm:flex-row items-center gap-3 sm:gap-8 text-sm font-sans text-white/60">
            <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand transition-colors">
              {CONTACT_EMAIL}
            </a>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">·</span>
            <span>{CONTACT_LOCATION}</span>
          </address>

          <div className="h-px w-24 bg-white/10"></div>

          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* The year is prerendered at build time; the browser corrects it after New Year. */}
            <div suppressHydrationWarning className="text-[10px] font-sans text-white/20 uppercase tracking-[0.4em]">
              © {new Date().getFullYear()} VAYUK SOLUTIONS — BUILDING FOR SMEs.
            </div>
            <div className="flex gap-6 text-[9px] font-bold uppercase tracking-widest text-white/30">
              <a href="/#/privacy" className="hover:text-brand transition-colors">Privacy Policy</a>
              <a href="/#/terms" className="hover:text-brand transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;