# Shah Petroleum Service — Landing Site

One-page landing site for Shah Petroleum Service, a petrol/diesel wholesale supplier in Sindh, Pakistan.

**Stack:** Next.js 14 · Tailwind CSS · Framer Motion

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Updating the fuel price (every 2 weeks)

Edit [`data/fuelPrice.json`](data/fuelPrice.json):

```json
{
  "petrol": "310.71",
  "diesel": "323.30",
  "effectiveDate": "July 11, 2026"
}
```

Change the numbers and date, save, and redeploy. No code changes needed.

## Contact form

The form has no backend — submitting opens WhatsApp (+92 340 2727725) with the
enquiry pre-filled, matching the business's primary conversion path. Swap in an
email/API handler later if needed.

## Images

All images live in `public/images/`. Source files are in the parent folder;
the large AI-generated PNGs were converted to compressed JPEGs for the web.
