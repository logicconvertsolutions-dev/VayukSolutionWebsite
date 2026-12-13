import React from 'react';
import ScrollReveal from './ScrollReveal';

// The main offer. Listed first in the contact form's "What do you need?" field.
export const MISSED_CALL_SERVICE = 'AI Missed-Call & Lead Follow-Up';

// Also feeds the "What do you need?" field on the contact form.
export const serviceData = [
  {
    title: "Websites",
    description: "Fast, modern websites and landing pages that win local customers. Built to turn visitors into calls, bookings and quotes, 24/7.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "text-brand"
  },
  {
    title: "Custom Software / SaaS",
    description: "Web apps, customer portals, internal tools and SaaS products built around how you work. Manage your team, inventory and customers in one clean place.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: "text-accent"
  },
  {
    title: "Automation & Integrations",
    description: "Connect the tools you already use so data moves on its own. No more copying leads, invoices and schedules between apps by hand.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: "text-brand"
  },
  {
    title: "AI Agents & Chatbots",
    description: "AI assistants that answer customers, reply to missed calls and follow up on leads while you sleep, so no opportunity slips away.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    color: "text-accent"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container mx-auto px-6 max-w-4xl">
        <ScrollReveal className="text-center mb-24">
          <span className="text-accent font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">More We Build</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-primary mb-6 leading-none">Practical Solutions.</h2>
          <p className="text-slateText text-lg font-normal max-w-xl mx-auto leading-relaxed">Beyond missed calls, we build websites, software and automation. No jargon, just tools that help your business grow and run smoother.</p>
        </ScrollReveal>

        <div className="space-y-12">
          {serviceData.map((service, idx) => (
            <ScrollReveal key={idx} delay={idx * 80}>
              <div className="group flex flex-col md:flex-row items-center gap-10 p-10 bg-background/30 rounded-[2.5rem] hover:bg-white hover:shadow-sm border border-transparent hover:border-brand/10 transition-all duration-500">
                <div className={`flex-shrink-0 w-20 h-20 bg-white rounded-3xl shadow-sm flex items-center justify-center ${service.color} group-hover:bg-brand group-hover:text-white transition-all`}>
                  {service.icon}
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-2xl font-heading font-bold text-primary mb-3 uppercase tracking-tight">{service.title}</h3>
                  <p className="text-slateText text-base leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;