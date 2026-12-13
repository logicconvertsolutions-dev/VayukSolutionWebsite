import React from 'react';
import ScrollReveal from './ScrollReveal';
import PriceTag from './PriceTag';

const included = [
  'Instant text back on every missed call, 24/7',
  'Replies written for your business, using answers you approve',
  'Booking link or open times sent to the caller',
  'A summary of each lead sent to your phone or email',
  'Set-up, testing and changes done for you',
];

// The main offer with its starting price. On the home page and on every industry page.
const MissedCallOffer: React.FC<{ industryName?: string }> = ({ industryName }) => (
  <section id="offer" className="section-padding bg-accent relative overflow-hidden">
    <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/10 rounded-full blur-3xl pointer-events-none"></div>
    <div className="container mx-auto px-6 max-w-4xl relative z-10">
      <ScrollReveal className="text-center">
        <span className="text-brand font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">The Offer</span>
        <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-white mb-6 leading-tight">
          AI Missed-Call &amp; Lead Follow-Up{industryName ? <><br /><span className="text-brand">for {industryName}</span></> : null}
        </h2>
        <p className="text-white/70 text-lg max-w-xl mx-auto leading-relaxed mb-10">
          One simple service that turns missed calls into booked work. Your number stays the same.
        </p>
        <div className="bg-white rounded-[2.5rem] p-10 md:p-12 text-left max-w-2xl mx-auto shadow-2xl">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-accent/50 mb-6">What’s included</p>
          <ul className="space-y-4 mb-10">
            {included.map(item => (
              <li key={item} className="flex items-start gap-4">
                <span className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                </span>
                <span className="text-slateText">{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 pt-8 border-t border-primary/5">
            <PriceTag className="text-2xl" />
            <a href="#contact" className="inline-block text-center px-10 py-4 bg-brand text-white font-bold rounded-full shadow-lg shadow-brand/20 hover:brightness-105 active:scale-95 transition-all uppercase tracking-widest text-xs">
              Book a Free Call
            </a>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default MissedCallOffer;
