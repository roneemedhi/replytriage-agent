# B2B Reply Triage Agent

> The replies are already in your inbox. Sorting them should not take your morning.

A simulated demo for outbound B2B teams. Paste a campaign reply and it is classified with the next step attached, so interested buyers move fast and opt-outs are suppressed, not argued with.

🚀 **Live Interactive Demo:** [Launch App](https://replytriage.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![B2B Reply Triage Agent home screen, labelled simulated demo and enquiry only, with the pilot offer below the hero](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

B2B SaaS founders and agencies running outbound campaigns, where the bottleneck is no longer sending, it is reading every reply and deciding what happens next.

## What it does

- Classifies a reply into Interested, Objection, Not now, Opt-out or Needs human review.
- Pairs every label with an action, book the meeting, draft an answer for human approval, nurture for next quarter, suppress immediately, or route to the owner with no auto-reply.
- Puts opt-outs first. A reply asking to stop is never treated as an objection to overcome.
- Shows the pilot workflow end to end, connect your own inbox, classify every reply, human approval before sends, then calendar booking, CRM updates and a daily report.
- Keeps the enquiry form honest for a demo, entries save in your browser only, and the admin inbox can export them as JSON.

## What to try first

1. Run the sample reply, then change it to a price objection and see the next step change.
2. Try an unsubscribe reply and a not now reply, the handling is deliberately different.
3. Try something ambiguous. It should land in human review rather than guessing.

## Status

Simulated demo, enquiry only. No payments, no live messaging, no inbox connection and no CRM writes. The classifier in this demo is a small rule set in the browser, shown so you can judge the workflow, and the pilot offer on the live page sets out the terms a real engagement would be measured on.

Reply text in the demo is capped at 10,000 characters with a plain note, and an empty reply goes to human review instead of being guessed at. Light and dark themes both meet WCAG AA, the choice is saved, and the page works from 320px to 2560px with no overlap.

## Run locally

```bash
npm run serve
# open http://localhost:8802
npm test
```

## Tech stack

Plain HTML, CSS and JavaScript modules, no build step and no dependencies. Classification logic sits in `src/logic.js` with tests in `tests/logic.test.mjs`.

## Contributing

Issues and suggestions are welcome. Keep changes focused, run `npm test`, and never commit secrets or real prospect data. There is no CONTRIBUTING file in this repository yet.

## Licence

No licence is stated in this repository. The code is public to read and evaluate, but no reuse rights are granted until a licence is added.
