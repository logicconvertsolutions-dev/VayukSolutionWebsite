import React from 'react';
import ScrollReveal from './ScrollReveal';
import ChatDemo from './ChatDemo';
import PriceTag from './PriceTag';
import MissedCallOffer from './MissedCallOffer';
import IndustryGrid from './IndustryGrid';
import Process from './Process';
import Contact from './Contact';
import type { Industry } from '../industries';
import { MISSED_CALL_SERVICE } from './Services';

// One landing page per industry, at /industries/<slug>, for cold emails and search.
const IndustryPage: React.FC<{ industry: Industry }> = ({ industry }) => (
  <>
    <section className="relative pt-40 pb-20 lg:pt-52 lg:pb-28 overflow-hidden bg-background">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-block px-4 py-1.5 mb-8 bg-white border border-brand/10 rounded-full font-sans text-xs font-bold tracking-widest text-accent uppercase shadow-sm">
              {industry.eyebrow}
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-primary leading-[1.1] mb-8">
              {industry.headline}
            </h1>
            <p className="text-lg text-slateText mb-8 leading-relaxed">{industry.subhead}</p>
            <PriceTag className="text-lg mb-10" />
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-10 py-5 bg-brand text-white font-bold button-pill shadow-lg shadow-brand/20 hover:scale-105 hover:brightness-105 active:scale-95 text-center transition-all uppercase tracking-widest text-xs">
                Book a Free Call
              </a>
              <a href="#offer" className="px-10 py-5 bg-white text-accent font-bold button-pill border border-accent/5 shadow-sm text-center transition-all uppercase tracking-widest text-xs">
                What’s Included
              </a>
            </div>
          </div>
          <ChatDemo lines={industry.chat} />
        </div>
      </div>
    </section>

    <section className="section-padding bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">Sound Familiar?</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-primary leading-none">Where the Work Gets Lost.</h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-6">
          {industry.problems.map((p, idx) => (
            <ScrollReveal key={p.title} delay={idx * 80} className="h-full">
              <div className="h-full p-8 bg-background/40 rounded-[2rem] border border-primary/5">
                <h3 className="text-xl font-heading font-bold text-primary mb-3">{p.title}</h3>
                <p className="text-slateText text-sm leading-relaxed">{p.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>

    <section className="section-padding bg-background">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal>
          <span className="text-brand font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block text-center">What It Handles</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-primary mb-12 leading-none text-center">
            Made for {industry.name}.
          </h2>
          <ul className="grid sm:grid-cols-2 gap-4">
            {industry.handles.map(item => (
              <li key={item} className="flex items-start gap-4 p-6 bg-white rounded-2xl border border-primary/5">
                <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                </span>
                <span className="text-slateText">{item}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>

    <MissedCallOffer industryName={industry.name} />

    <section className="section-padding bg-white">
      <div className="container mx-auto px-6 max-w-3xl">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-tight text-primary mb-10 text-center">Common Questions</h2>
          <div className="space-y-6">
            {industry.faq.map(f => (
              <div key={f.q} className="p-8 bg-background/40 rounded-[2rem] border border-primary/5">
                <h3 className="font-heading font-bold text-primary text-lg mb-2">{f.q}</h3>
                <p className="text-slateText leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>

    <Process />
    <Contact defaultService={MISSED_CALL_SERVICE} />
    <IndustryGrid exclude={industry.slug} />
  </>
);

export default IndustryPage;
