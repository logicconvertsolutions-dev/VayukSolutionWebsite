import { clientIp, error, rateLimited } from './_lib.js';

// Field name -> max length. Names match Salesforce Web-to-Lead fields, plus "service".
const FIELDS = {
  first_name: 40,
  last_name: 80,
  email: 80,
  company: 40,
  city: 40,
  country_code: 2,
  state_code: 3,
  service: 60,
  description: 2000,
} as const;

type Lead = Record<keyof typeof FIELDS, string>;

export default {
  async fetch(req: Request) {
    if (req.method !== 'POST') return error('Method not allowed.', 405);
    if (rateLimited(`lead:${clientIp(req)}`, 5)) {
      return error('Too many messages from your connection. Please try again later.', 429);
    }

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return error('Invalid request.', 400);
    }
    const lead = {} as Lead;
    for (const [key, max] of Object.entries(FIELDS) as [keyof Lead, number][]) {
      const value = typeof body?.[key] === 'string' ? (body[key] as string).trim() : '';
      if (value.length > max) return error(`The ${key.replace('_', ' ')} field is too long.`, 400);
      lead[key] = value;
    }
    if (!lead.first_name || !lead.last_name || !lead.company || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
      return error('Please fill in your name, a valid email and your company.', 400);
    }

    // Honeypot: a hidden field people never see. A filled one is probably a bot, but autofill can
    // fill it too, so flag it in Discord instead of dropping it, and keep it out of Salesforce.
    const likelySpam = Boolean(body?.hp_field);

    // Discord is the success signal: Salesforce answers 200 even when it drops a lead.
    const [discord, salesforce, email] = await Promise.allSettled([
      notifyDiscord(lead, likelySpam),
      likelySpam ? Promise.resolve() : sendToSalesforce(lead),
      notifyEmail(lead, likelySpam),
    ]);
    if (salesforce.status === 'rejected') console.error('lead: Salesforce failed', salesforce.reason);
    if (email.status === 'rejected') console.error('lead: email failed', email.reason);
    if (discord.status === 'rejected') {
      console.error('lead: Discord failed', discord.reason);
      return error('We could not send your message. Please try again shortly.', 502);
    }
    return Response.json({ ok: true });
  },
};

async function notifyDiscord(lead: Lead, likelySpam: boolean) {
  const url = process.env.DISCORD_WEBHOOK_URL;
  if (!url) throw new Error('DISCORD_WEBHOOK_URL is not set');
  const location = [lead.city, lead.state_code, lead.country_code].filter(Boolean).join(', ') || '-';
  const content = [
    `${likelySpam ? '[Likely spam: hidden field was filled] ' : ''}**New lead: ${lead.service || 'No service selected'}**`,
    `**Name:** ${lead.first_name} ${lead.last_name}`,
    `**Email:** ${lead.email}`,
    `**Company:** ${lead.company}`,
    `**Location:** ${location}`,
    `**Message:**\n${lead.description || '-'}`,
  ].join('\n');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    // Discord caps messages at 2000 characters; parse: [] stops "@everyone" in a lead from pinging.
    body: JSON.stringify({ content: content.slice(0, 2000), allowed_mentions: { parse: [] } }),
  });
  if (!res.ok) throw new Error(`Discord responded ${res.status}`);
}

// Email copy via Resend, sent from the verified vayuksolutions.ca domain. Optional: skipped until
// both env vars are set. Reply-To is the lead, so answering the email answers them.
async function notifyEmail(lead: Lead, likelySpam: boolean) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL_TO;
  if (!key || !to) return;
  const location = [lead.city, lead.state_code, lead.country_code].filter(Boolean).join(', ') || '-';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM || 'Vayuk Solutions <leads@vayuksolutions.ca>',
      to: to.split(',').map((s) => s.trim()),
      reply_to: lead.email,
      subject: `${likelySpam ? '[Likely spam] ' : ''}New lead: ${lead.first_name} ${lead.last_name}, ${lead.company}`,
      text: [
        `Service: ${lead.service || 'No service selected'}`,
        `Name: ${lead.first_name} ${lead.last_name}`,
        `Email: ${lead.email}`,
        `Company: ${lead.company}`,
        `Location: ${location}`,
        '',
        lead.description || '-',
      ].join('\n'),
    }),
  });
  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`);
}

// The org's "What do you need?" custom picklist (from its Web-to-Lead form generator).
// A new org gets a new field ID: regenerate the form there and copy the select's name.
const SF_SERVICE_FIELD = '00Nfj00005vCtGf';
// Website service titles that the picklist spells differently.
const SF_SERVICE_VALUES: Record<string, string> = {
  'Automation & Integrations': 'Automation and Integrations',
};
const COUNTRY_NAMES: Record<string, string> = { CA: 'Canada', US: 'United States' };

// CRM copy. Salesforce can drop a lead and still answer 200 (a picklist value it doesn't know,
// or "Require reCAPTCHA" on Web-to-Lead), so it never decides success.
async function sendToSalesforce(lead: Lead) {
  const oid = process.env.SALESFORCE_ORG_ID;
  if (!oid) throw new Error('SALESFORCE_ORG_ID is not set');
  const { service, description, country_code, state_code, ...fields } = lead;
  // The org has State/Country picklists off, so send the plain text fields.
  const form = new URLSearchParams({
    ...fields,
    oid,
    lead_source: 'Web',
    state: state_code,
    country: COUNTRY_NAMES[country_code] ?? country_code,
    [SF_SERVICE_FIELD]: SF_SERVICE_VALUES[service] ?? service,
    description: [service && `Service: ${service}`, description].filter(Boolean).join('\n'),
  });
  const res = await fetch('https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8', {
    method: 'POST',
    body: form,
  });
  if (!res.ok) throw new Error(`Salesforce responded ${res.status}`);
}
