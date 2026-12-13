import React from 'react';
import type { ChatLine } from '../industries';

// A text conversation between a caller and the AI assistant, used as an illustration.
const ChatDemo: React.FC<{ lines: ChatLine[] }> = ({ lines }) => (
  <div className="relative group">
    <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-brand/5 relative z-10">
      <p className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-accent/40 mb-4">Example text conversation</p>
      <div className="bg-background rounded-[2rem] p-6 space-y-4 font-sans border border-primary/5">
        <div className="text-center text-[11px] text-slateText/60 italic">Missed call · texted back automatically</div>
        {lines.map((line, i) => (
          <div key={i} className={`flex ${line.from === 'customer' ? 'justify-start' : 'justify-end'}`}>
            <div className={line.from === 'customer'
              ? 'bg-white text-slateText px-4 py-2.5 rounded-2xl rounded-tl-none text-sm border border-primary/5 shadow-sm max-w-[85%]'
              : 'bg-brand text-white px-4 py-2.5 rounded-2xl rounded-tr-none text-sm shadow-md max-w-[85%]'}>
              {line.text}
            </div>
          </div>
        ))}
      </div>
    </div>
    <div className="absolute -inset-4 bg-brand/5 rounded-[4rem] blur-2xl group-hover:bg-brand/10 transition-colors"></div>
  </div>
);

export default ChatDemo;
