# Vayuk Solutions website

React + Vite site with two serverless functions in `api/`, deployed on Vercel.

- `api/analyze.ts`: the "Free ROI Check". Sends the visitor's text to Claude Haiku 5.5. The API key stays on the server.
- `api/lead.ts`: the contact form. Posts each lead to a Discord channel and, when configured, to Salesforce Web-to-Lead.

Both endpoints allow 5 requests per visitor per hour.

## Environment variables (Vercel → Project → Settings → Environment Variables)

| Name | Required | What it is |
|---|---|---|
| `ANTHROPIC_API_KEY` | yes | From console.anthropic.com. Also set a monthly spend limit there. |
| `DISCORD_WEBHOOK_URL` | yes | Discord: Server Settings → Integrations → Webhooks → New Webhook → Copy Webhook URL. |
| `RESEND_API_KEY` | no | Resend → API Keys → Create (sending access, domain vayuksolutions.ca). With `LEAD_EMAIL_TO`, each lead is also emailed. |
| `LEAD_EMAIL_TO` | no | Inbox (or comma-separated inboxes) that gets the lead emails. |
| `LEAD_EMAIL_FROM` | no | Sender, default `Vayuk Solutions <leads@vayuksolutions.ca>`. Must be on a verified Resend domain. |
| `SALESFORCE_ORG_ID` | no | Salesforce org ID (starts with `00D`). Leave unset while Salesforce is being reset; leads still go to Discord. |

Never put these values in code or in `VITE_*` variables: those end up in the public site.

## Run locally

Prerequisites: Node.js and the Vercel CLI (`npm i -g vercel`).

1. `npm install`
2. `vercel link`, then `vercel env pull .env.local`
3. `vercel dev`. Plain `npm run dev` serves the site without the `/api` functions.
