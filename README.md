# B2B Reply Triage Agent

Classifies campaign replies, drafts human-approved responses, books meetings and updates the CRM.

🚀 **Live Interactive Demo:** [Launch App](https://replytriage.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/replytriage-agent` (not created yet)
- Buyer: B2B SaaS founders and agencies
- Pricing: $499 / 14-day pilot, then $999/mo managed
- Kill criteria: Kill if fewer than 2 meetings from 500 targeted sends, or classification accuracy under 90%.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Enquiries save to browser localStorage only; admin inbox exports JSON.

## Run locally
`npm run serve` then open http://localhost:8802

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/replytriage-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `replytriage.productbyronee.me`), verify title, footer, demo and `/health.json` in a fresh tab.

© Ronee Medhi · [productbyronee.m](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
