// One entry per industry page at /industries/<slug>. prerender.js writes a page for each,
// and the sitemap lists them. Example conversations are illustrations, not real customers.
export interface ChatLine {
  from: 'customer' | 'assistant';
  text: string;
}

export interface Industry {
  slug: string;
  name: string; // short label for cards and menus
  title: string; // <title> and og:title
  metaDescription: string;
  eyebrow: string;
  headline: string;
  subhead: string;
  problems: { title: string; text: string }[];
  chat: ChatLine[];
  handles: string[]; // what the assistant takes care of for this industry
  faq: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: 'trades',
    name: 'HVAC & Trades',
    title: 'Missed-Call Text Back for HVAC, Plumbing & Trades | Vayuk Solutions',
    metaDescription: 'When you are on a job and miss a call, an AI assistant texts the customer back, gets the details and books the visit. Set up for GTA trades businesses by Vayuk Solutions.',
    eyebrow: 'For HVAC, plumbing, electrical & roofing',
    headline: 'You’re on a job. Your next customer is calling someone else.',
    subhead: 'When you can’t pick up, our AI assistant texts the caller back within seconds, gets the job details and offers a time, so the work comes to you instead of the next company on the list.',
    problems: [
      { title: 'Hands full, phone ringing', text: 'You can’t answer from a crawl space or a roof, and most callers won’t leave a voicemail.' },
      { title: 'Emergency calls go to whoever answers', text: 'A no-heat or burst-pipe customer calls down the list until someone picks up.' },
      { title: 'Quotes slip through the cracks', text: 'Calling back at 7 PM means half the leads have already booked elsewhere.' },
    ],
    chat: [
      { from: 'customer', text: 'Hi, my furnace stopped working. Can someone come today?' },
      { from: 'assistant', text: 'Sorry we missed your call, our techs are on a job. I can get you on today’s list. What’s your address and the furnace make, if you know it?' },
      { from: 'customer', text: '24 Maple Ave, it’s a Lennox.' },
      { from: 'assistant', text: 'Thanks! I’ve sent this to the team and they’ll confirm a time shortly. You can also pick a slot here: [booking link]' },
    ],
    handles: [
      'Texts back every missed call, day or night',
      'Collects the address, the problem and photos if needed',
      'Flags urgent jobs like no heat or leaks for a fast call back',
      'Offers your booking link or open times',
    ],
    faq: [
      { q: 'Do I need a new phone number?', a: 'No. We work with the business number you already have, so customers call the same number they always have.' },
      { q: 'Will it promise prices I don’t charge?', a: 'No. It only gives the answers you approve. Anything else, like a firm quote, it passes to you.' },
    ],
  },
  {
    slug: 'clinics',
    name: 'Dental & Physio Clinics',
    title: 'Missed-Call Text Back for Dental & Physio Clinics | Vayuk Solutions',
    metaDescription: 'When the front desk is busy and a call is missed, an AI assistant texts the patient back and helps them book. Set up for GTA dental and physiotherapy clinics by Vayuk Solutions.',
    eyebrow: 'For dental offices & physiotherapy clinics',
    headline: 'Every missed call at the front desk is an empty chair.',
    subhead: 'When your team is with a patient and the phone rings out, our AI assistant texts the caller back within seconds and helps them book, so new patients don’t move on to the next clinic.',
    problems: [
      { title: 'The front desk can’t do everything', text: 'Check-ins, payments and insurance calls come first, and the phone waits.' },
      { title: 'New patients call around', text: 'Someone looking for a dentist or physio this week books with the first clinic that answers.' },
      { title: 'After-hours calls go nowhere', text: 'Evening and weekend callers hear a voicemail and try somewhere else.' },
    ],
    chat: [
      { from: 'customer', text: 'Hi, are you taking new patients? I need a cleaning.' },
      { from: 'assistant', text: 'Thanks for calling! Yes, we’re welcoming new patients. You can choose a time that suits you here: [booking link]' },
      { from: 'customer', text: 'Do you do direct billing?' },
      { from: 'assistant', text: 'Good question. I’ll have our front desk confirm that for your plan today. What’s the best number to reach you?' },
    ],
    handles: [
      'Texts back every missed call, including after hours',
      'Answers the booking questions you approve, like hours and location',
      'Sends your online booking link',
      'Passes anything clinical or billing-related to your team, not the AI',
    ],
    faq: [
      { q: 'Does it give medical advice?', a: 'No. It sticks to booking and the simple questions you approve, and passes anything clinical to your staff.' },
      { q: 'Does it work with our booking system?', a: 'We start by sending your existing online booking link. Deeper connections depend on the system you use, and we’ll tell you what’s possible on our first call.' },
    ],
  },
  {
    slug: 'auto-repair',
    name: 'Auto Repair Shops',
    title: 'Missed-Call Text Back for Auto Repair Shops | Vayuk Solutions',
    metaDescription: 'When the service desk is under a car and misses a call, an AI assistant texts the driver back and books them in. Set up for GTA auto repair shops by Vayuk Solutions.',
    eyebrow: 'For auto repair & tire shops',
    headline: 'Your techs are under a car. The phone keeps ringing.',
    subhead: 'When nobody can grab the phone, our AI assistant texts the driver back within seconds, gets the vehicle and the problem, and books them in, before they call the shop down the road.',
    problems: [
      { title: 'One service desk, many calls', text: 'Drop-offs, pickups and parts calls all hit the same phone at the same time.' },
      { title: 'Price shoppers move fast', text: 'Drivers asking about brakes or tires call three shops and book the first one that answers.' },
      { title: 'Busy seasons swamp you', text: 'Tire swap season brings more calls than any front desk can take.' },
    ],
    chat: [
      { from: 'customer', text: 'How much for front brakes on a 2018 Civic?' },
      { from: 'assistant', text: 'Thanks for calling! We need a quick look to give an exact price, and we have time Tuesday at 8 AM. Want that spot?' },
      { from: 'customer', text: 'Yes please.' },
      { from: 'assistant', text: 'Done. You’re booked for Tuesday at 8 AM. Reply here if anything changes.' },
    ],
    handles: [
      'Texts back every missed call',
      'Collects the year, make, model and the problem',
      'Offers open drop-off times or your booking link',
      'Sends you a summary so you can call back with a quote',
    ],
    faq: [
      { q: 'Can it quote prices?', a: 'Only the ones you give it, like a set tire swap price. For anything that needs an inspection, it books the visit instead.' },
      { q: 'What if a customer wants to talk to a person?', a: 'It says someone will call them back and sends you an alert straight away.' },
    ],
  },
  {
    slug: 'cleaning',
    name: 'Cleaning Companies',
    title: 'Missed-Call Text Back for Cleaning Companies | Vayuk Solutions',
    metaDescription: 'When your crew is out cleaning and misses a call, an AI assistant texts the customer back and gathers what you need to quote. Set up for GTA cleaning companies by Vayuk Solutions.',
    eyebrow: 'For residential & commercial cleaners',
    headline: 'Your crew is cleaning. New customers are waiting for a quote.',
    subhead: 'When you miss a call, our AI assistant texts back within seconds and collects the size, the address and the date, so you can send a quote the same day.',
    problems: [
      { title: 'You’re on site all day', text: 'Calls come in while you’re working, and callbacks wait until evening.' },
      { title: 'Quotes need details', text: 'Back-and-forth about square footage, rooms and dates eats your time.' },
      { title: 'Move-out cleans are time-sensitive', text: 'People moving need an answer today, not tomorrow.' },
    ],
    chat: [
      { from: 'customer', text: 'Do you do move-out cleans? It’s a 2-bedroom condo.' },
      { from: 'assistant', text: 'Yes, we do! What’s the address and your move-out date? I’ll get you a quote today.' },
      { from: 'customer', text: 'Liberty Village, January 31.' },
      { from: 'assistant', text: 'Got it. I’ve sent this to the team and you’ll have your quote by text shortly.' },
    ],
    handles: [
      'Texts back every missed call',
      'Collects the size, address, type of clean and date',
      'Sends you a ready-to-quote summary',
      'Follows up with customers who haven’t replied',
    ],
    faq: [
      { q: 'Can it follow up on old quotes?', a: 'Yes. We can set it to send a polite reminder to customers who got a quote but haven’t booked.' },
      { q: 'Is this only for big companies?', a: 'No. It’s built for small teams and owner-operators who are on site all day.' },
    ],
  },
  {
    slug: 'property-management',
    name: 'Property Managers',
    title: 'Missed-Call Text Back for Property Managers | Vayuk Solutions',
    metaDescription: 'An AI assistant that texts back missed calls from tenants and rental prospects, logs maintenance requests and books showings. Set up for GTA property managers by Vayuk Solutions.',
    eyebrow: 'For property managers & landlords',
    headline: 'Tenants and prospects call at all hours. You can’t answer them all.',
    subhead: 'Our AI assistant texts back every missed call, logs maintenance requests with the unit and the issue, and books showings for rental prospects, so nothing waits until Monday.',
    problems: [
      { title: 'Maintenance calls pile up', text: 'Tenants call, leave a vague voicemail, and you call back to get the details.' },
      { title: 'Vacancies cost money', text: 'A prospect who can’t get a showing booked moves on to the next listing.' },
      { title: 'After-hours calls', text: 'Evening and weekend calls are the hardest to answer and the easiest to lose.' },
    ],
    chat: [
      { from: 'customer', text: 'Is the 2-bedroom on Queen St still available? Can I see it this weekend?' },
      { from: 'assistant', text: 'Thanks for reaching out! Yes, it’s available. We have showings Saturday at 11 AM or 2 PM. Which works for you?' },
      { from: 'customer', text: '11 AM.' },
      { from: 'assistant', text: 'You’re booked for Saturday at 11 AM. We’ll send the address and a reminder the day before.' },
    ],
    handles: [
      'Texts back every missed call from tenants and prospects',
      'Logs maintenance requests with the unit, the issue and photos',
      'Flags urgent issues for your on-call person',
      'Books showings for open units',
    ],
    faq: [
      { q: 'How does it know what’s urgent?', a: 'You tell us what counts as urgent, like leaks or no heat, and it alerts your on-call person for those.' },
      { q: 'Can it work across several buildings?', a: 'Yes. It can ask for the building and unit and send each request to the right person.' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate Teams',
    title: 'Missed-Call Text Back for Real Estate Teams | Vayuk Solutions',
    metaDescription: 'When you are at a showing and miss a call, an AI assistant texts the buyer or seller back, answers listing questions and books a time. Set up for GTA real estate teams by Vayuk Solutions.',
    eyebrow: 'For realtors & real estate teams',
    headline: 'You’re at a showing. A buyer is calling about your listing.',
    subhead: 'When you can’t pick up, our AI assistant texts the caller back within seconds, answers the listing questions you approve and books a showing or a call, so the lead stays yours.',
    problems: [
      { title: 'Leads go cold in minutes', text: 'Someone calling about a listing will try the next agent if they don’t hear back fast.' },
      { title: 'You’re always with a client', text: 'Showings, open houses and offers leave little time to return calls.' },
      { title: 'Follow-up is hard to keep up', text: 'Open-house sign-ins and website inquiries need a reply, and it’s easy to fall behind.' },
    ],
    chat: [
      { from: 'customer', text: 'Saw your listing on Elm St. Can I see it this week?' },
      { from: 'assistant', text: 'Thanks for reaching out! I can book a showing Wednesday at 6 PM or Thursday at 5 PM. Are you working with an agent already?' },
      { from: 'customer', text: 'No agent. Wednesday works.' },
      { from: 'assistant', text: 'Great, you’re booked for Wednesday at 6 PM. I’ll send the details and a reminder.' },
    ],
    handles: [
      'Texts back every missed call and new inquiry',
      'Answers the listing questions you approve',
      'Books showings or a call with you',
      'Asks the questions you want, like budget or whether they have an agent',
    ],
    faq: [
      { q: 'Will it answer questions about offers or price?', a: 'Only what you approve. Anything about offers or negotiation goes straight to you.' },
      { q: 'Can it work for a whole team?', a: 'Yes. It can send each lead to the right agent based on the listing or area.' },
    ],
  },
];

export const findIndustry = (path: string): Industry | undefined => {
  const m = path.match(/^\/industries\/([a-z-]+)\/?$/);
  return m ? industries.find(i => i.slug === m[1]) : undefined;
};
