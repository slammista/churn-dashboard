# CLAUDE.md — Churn Dashboard (Next.js)

## Project Overview
Interactive dashboard that visualizes the results of a Gradient Boosting churn prediction model.
All data is embedded statically (no backend, no API calls).

## Stack
- Next.js 15 (App Router)
- TypeScript
- Recharts 3
- Tailwind CSS v4
- Deploy: Vercel

## Project Structure
```
churn-dashboard/
├── app/
│   ├── data/
│   │   └── results.json    # Model output from Python pipeline (source of truth)
│   ├── page.tsx            # Main dashboard — all charts and layout live here
│   ├── layout.tsx          # Root layout + metadata
│   └── globals.css         # Minimal reset
├── package.json
└── CLAUDE.md
```

## How to Run
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
```

## How to Deploy on Vercel
```bash
npm i -g vercel
vercel --prod
```
Or: push to GitHub → import on vercel.com → Deploy (auto-detected as Next.js).

## Key Conventions
- All chart data comes from `app/data/results.json` — edit that file to update charts
- Colors are defined as constants at the top of `page.tsx` (RED, TEAL, GOLD, etc.)
- Each chart is wrapped in a `<ChartCard>` component
- To add a new chart: add data to results.json, import in page.tsx, add a ChartCard
- `formatter` props on Recharts labels must use `(v: any)` due to Recharts type constraints

## Data Shape (results.json)
- `metrics` — AUC, F1, precision, recall, accuracy
- `cvComparison` — 3-model CV AUC comparison
- `rocCurve` / `prCurve` — arrays of {fpr,tpr} / {precision,recall}
- `featureImportance` — top 15 features with importance score
- `contractChurn`, `inetChurn`, `tenureChurn` — EDA churn rates by segment
- `chargesHistogram` — monthly charges distribution by churn label
- `confusionMatrix` — {tn, fp, fn, tp}
