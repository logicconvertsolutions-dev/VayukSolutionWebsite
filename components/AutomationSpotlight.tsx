import React from 'react';
import ScrollReveal from './ScrollReveal';
import ChatDemo from './ChatDemo';
import { industries } from '../industries';

const steps = [
  { title: 'A call goes unanswered', text: 'You’re on a job, with a customer or closed for the day.' },
  { title: 'The caller gets a text within seconds', text: 'The AI assistant replies in your business’s name and asks what they need.' },
  { title: 'They book, or you get the details', text: 'It offers a time or your booking link and sends you a summary to follow up.' },
];

const AutomationSpotlight: React.FC = () => {
  return (
    <section id="automation-spotlight" className="section-padding bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <ScrollReveal>
            <span className="text-brand font-sans text-[10px] tracking-[0.4em] uppercase font-bold mb-4 block">How It Works</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold tracking-tight text-primary mb-8 leading-[1.1]">Never Miss a <br /> Quote Again.</h2>
            <p className="text-slateText text-lg mb-10 leading-relaxed">
              Most callers won’t leave a voicemail. They call the next business on the list.
              Our assistant answers them by text so you keep the job.
            </p>
            
            <ol className="space-y-6">
              {steps.map((step, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-heading font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-primary">{step.title}</p>
                    <p className="text-slateText text-sm leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </ScrollReveal>

          <ScrollReveal delay={150}>
            <ChatDemo lines={industries[0].chat} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AutomationSpotlight;
