
# TokenWise – LLM Cost Optimizer

TokenWise is a web application that helps teams estimate their Large Language Model (LLM) spending and identify potential cost optimization opportunities. It provides workload-based cost analysis, model recommendations, prompt caching and batch processing estimates.

## Features

- Multiple LLM workload configuration
- Model and provider selection
- Monthly token usage estimation
- Deterministic cost calculation
- Model optimization recommendations
- Prompt caching and batch processing estimates
- Monthly and annual savings report

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Lucide React

## Getting Started

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd tokenwise
npm install
npm run dev
```

Open http://localhost:3000

## Project Structure

```text
tokenwise/
├── app/
│   ├── analyzer/
│   ├── results/
│   ├── page.tsx
│   └── layout.tsx
├── lib/
│   └── cost-engine.ts
├── public/
├── README.md
└── package.json
```

## Environment Variables

No external API key is currently required for the basic cost calculation.

## Engineering Trade-offs

1. TypeScript provides type safety.
2. Cost calculations are separated from UI components.
3. Browser local storage is used for initial workload persistence.
4. Pricing is maintained in a centralized model pricing table.
5. Optimization estimates are deterministic and do not require an LLM API call.

## Limitations

- Pricing data must be verified against official provider pricing.
- Advanced AI-powered natural language intake is not yet implemented.
- Persistent database storage and transactional email integration are pending.
- Public shareable reports are pending.

## Screenshots

Add screenshots of:
- Landing page
- Workload analyzer
- Results dashboard

## Demo

Live URL: Add deployed URL here.

## Author

Developed as a web development project using Next.js and TypeScript.
