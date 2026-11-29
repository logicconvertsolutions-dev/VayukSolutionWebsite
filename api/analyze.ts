import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { z } from 'zod';
import { clientIp, error, rateLimited } from './_lib.js';

const client = new Anthropic(); // reads ANTHROPIC_API_KEY

const MAX_INPUT = 500;

const Analysis = z.object({
  summary: z.string(),
  aiSolution: z.string(),
  estimatedROI: z.string(),
  implementationEase: z.string(),
});

const SYSTEM = `You help owners of small and medium businesses who are not technical.
The user describes one problem that slows their business down. Reply with:
- summary: one short sentence naming the core problem.
- aiSolution: two or three plain-English sentences on how a website, custom software, workflow automation or an AI assistant could fix it. No jargon.
- estimatedROI: a short, modest estimate of time or money saved, like "5-8 hours a week". It is an estimate, not a promise.
- implementationEase: two to four words on how soon it could be live, like "2-3 weeks".
If the text is not a business problem, say so politely in summary and ask them to describe a task in their business.`;

export default {
  async fetch(req: Request) {
    if (req.method !== 'POST') return error('Method not allowed.', 405);
    if (rateLimited(`ai:${clientIp(req)}`, 5)) {
      return error('You have used the free check 5 times this hour. Please try again later.', 429);
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return error('Invalid request.', 400);
    }
    const raw = (body as { painPoint?: unknown })?.painPoint;
    const painPoint = typeof raw === 'string' ? raw.trim() : '';
    if (!painPoint) return error('Please describe your challenge.', 400);
    if (painPoint.length > MAX_INPUT) return error(`Please keep it under ${MAX_INPUT} characters.`, 400);

    try {
      const response = await client.messages.parse({
        model: 'claude-haiku-5-5',
        max_tokens: 2048,
        output_config: { effort: 'low', format: zodOutputFormat(Analysis) },
        system: SYSTEM,
        messages: [{ role: 'user', content: painPoint }],
      });
      if (response.stop_reason !== 'end_turn' || !response.parsed_output) {
        console.error('analyze: unusable response, stop_reason =', response.stop_reason);
        return error('We could not analyze that. Please try rephrasing it.', 502);
      }
      return Response.json(response.parsed_output);
    } catch (e) {
      console.error('analyze: Claude API error', e);
      return error('The analysis is unavailable right now. Please try again in a minute.', 502);
    }
  },
};
