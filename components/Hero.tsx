import React from 'react';
import PriceTag from './PriceTag';

const HERO_IMG = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&auto=format&fit=crop';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-40 pb-24 lg:pt-56 lg:pb-32 overflow-hidden bg-background">
      {/* Soft Brand Glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <div className="inline-block px-4 py-1.5 mb-8 bg-white border border-brand/10 rounded-full font-sans text-xs font-bold tracking-widest text-accent uppercase shadow-sm">
            AI Missed-Call &amp; Lead Follow-Up
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tight text-primary leading-[1.1] mb-8 max-w-5xl">
            Never Lose a Job to a <span className="text-brand">Missed Call</span>.
          </h1>
          
          <p className="text-lg md:text-xl text-slateText mb-8 max-w-2xl leading-relaxed">
            When you can’t pick up, our AI assistant texts the caller back within seconds,
            answers their questions and helps them book, so the work comes to you instead of a competitor.
            We set it up for you and keep it running.
          </p>

          <PriceTag className="text-lg md:text-xl mb-12" />
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto px-10 py-5 bg-brand text-white font-bold button-pill shadow-lg shadow-brand/20 hover:scale-105 hover:brightness-105 active:scale-95 text-center transition-all uppercase tracking-widest text-xs"
            >
              Book a Free Call
            </a>
            <a 
              href="#automation-spotlight" 
              className="w-full sm:w-auto px-10 py-5 bg-white text-accent font-bold button-pill border border-accent/5 hover:bg-white/50 shadow-sm text-center transition-all uppercase tracking-widest text-xs"
            >
              See How It Works
            </a>
          </div>
          
          <div className="mt-24 w-full max-w-5xl">
            <div className="bg-white p-2 rounded-[2rem] shadow-sm border border-brand/5">
                <img 
                  src={`${HERO_IMG}&w=1600&h=900`}
                  srcSet={[640, 1024, 1280, 1600, 2048].map(w => `${HERO_IMG}&w=${w}&h=${w * 9 / 16} ${w}w`).join(', ')}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1024px) 1008px, calc(100vw - 48px)"
                  loading="lazy"
                  decoding="async"
                  alt="Streamlined Workflow" 
                  className="w-full h-auto aspect-[16/9] object-cover rounded-[1.8rem] opacity-90 shadow-inner"
                />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;