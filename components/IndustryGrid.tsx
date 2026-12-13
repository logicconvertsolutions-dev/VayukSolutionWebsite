import React from 'react';
import ScrollReveal from './ScrollReveal';
import { industries } from '../industries';

// Cards linking to each industry page. On an industry page, pass its slug to list only the others.
const IndustryGrid: React.FC<{ exclude?: string }> = ({ exclude }) => {
  const list = industries.filter(i => i.slug !== exclude);
  return (
    <section id="industries" className="section-padding bg-white">
      <div className="container mx-auto px-6 max-w-6xl">
        <ScrollReveal className="text-center mb-16">
          <span className="text-accent font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">
            {exclude ? 'Other Industries' : 'Who It’s For'}
          </span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-primary mb-6 leading-none">
            Built for Businesses That Live on the Phone.
          </h2>
          <p className="text-slateText text-lg max-w-xl mx-auto leading-relaxed">
            See how it works for your kind of business.
          </p>
        </ScrollReveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((industry, idx) => (
            <ScrollReveal key={industry.slug} delay={idx * 60} className="h-full">
              <a
                href={`/industries/${industry.slug}`}
                className="group block h-full p-8 bg-background/40 rounded-[2rem] border border-primary/5 hover:border-brand/20 hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <h3 className="text-xl font-heading font-bold text-primary mb-3 group-hover:text-brand transition-colors">{industry.name}</h3>
                <p className="text-slateText text-sm leading-relaxed mb-6">{industry.problems[0].text}</p>
                <span className="text-brand text-[10px] font-bold uppercase tracking-widest">See how it works →</span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustryGrid;
