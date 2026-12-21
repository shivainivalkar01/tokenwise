# TokenWise – LLM Cost Optimization Platform

TokenWise is a web-based LLM workload analysis platform designed to help developers and teams understand AI model usage costs and identify potential optimization opportunities.

It compares model pricing and estimates savings through model selection, prompt caching, batch processing and an optional committed-capacity discount scenario.

## Features

- **Workload Management:** Add and analyze multiple LLM workloads.
- **Smart Workload Input:** Convert plain-English workload descriptions into structured workload data using a rule-based parser.
- **Multi-Provider Pricing:** Supports OpenAI, Anthropic, Gemini, Mistral, DeepSeek and Together AI.
- **Cost Analysis:** Calculate estimated monthly and annual LLM spending.
- **Model Optimization:** Identify lower-cost models that meet the selected quality tier within the same provider.
- **Prompt Caching:** Estimate savings on repeated input tokens.
- **Batch Processing:** Estimate discounts for eligible batch workloads.
- **Meterline Scenario:** Model a conditional 20% committed-capacity discount.
- **Visual Reports:** View cost comparisons, savings breakdowns and optimization recommendations.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React application framework |
| React 19 | User interface |
| TypeScript | Type-safe application logic |
| Tailwind CSS 4 | Styling |
| Recharts | Data visualization |
| Lucide React | Icons |
| Vitest | Automated testing |
| Zod | Schema validation dependency |

## Supported Providers

- OpenAI
- Anthropic
- Google Gemini
- Mistral
- DeepSeek
- Together AI

The application uses a local pricing configuration. Pricing values and model quality tiers are prototype assumptions and should be verified against official provider documentation before making purchasing decisions.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/shivainivalkar01/tokenwise.git
```

Navigate to the project directory:

```bash
cd tokenwise
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run automated tests using Vitest |

## Testing

TokenWise includes automated cost-engine tests.

Current verified results:

- 1 test file passed.
- 8 automated tests passed.
- Cost calculation and model recommendation tested.
- Caching and batch discount calculations tested.
- Sequential discount calculations tested.
- Invalid percentage and quality inputs tested.
- ESLint completed successfully.
- Production build completed successfully.

Run the tests:

```bash
npm run test
```

See [TESTS.md](./TESTS.md) for testing scenarios and limitations.

## Project Structure

```text
tokenwise/
├── app/
│   ├── analyser/
│   │   └── page.tsx
│   ├── results/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── lib/
│   ├── cost-engine.ts
│   ├── cost-engine.test.ts
│   └── workload-parser.ts
├── public/
├── .github/
│   └── workflows/
├── README.md
├── ARCHITECTURE.md
├── BUILD_LOG.md
├── MODEL_TIERS.md
├── PRICING_SOURCES.md
├── PROMPTS.md
├── TESTS.md
├── RETRO.md
├── GTM.md
├── UNIT_ECONOMICS.md
├── CUSTOMER_CONVERSATIONS.md
├── LANDING_COPY.md
└── METRICS.md
```

## Important Limitations

- Workload parsing currently uses rule-based pattern matching, not an external LLM API.
- Pricing data is locally configured and requires regular verification.
- Model quality tiers are simplified assumptions, not benchmark results.
- Meterline savings are a conditional scenario, not a guaranteed discount.
- The current prototype does not implement a production backend or live provider billing integration.
- Automated tests currently focus on the deterministic cost engine.

## Documentation

Additional project documentation:

- [Architecture](./ARCHITECTURE.md)
- [Build Log](./BUILD_LOG.md)
- [Pricing Sources](./PRICING_SOURCES.md)
- [Model Tiers](./MODEL_TIERS.md)
- [Testing](./TESTS.md)
- [Prompt Documentation](./PROMPTS.md)
- [Retrospective](./RETRO.md)
- [Go-to-Market Strategy](./GTM.md)
- [Unit Economics](./UNIT_ECONOMICS.md)
- [Customer Conversations](./CUSTOMER_CONVERSATIONS.md)
- [Landing Page Copy](./LANDING_COPY.md)
- [Metrics](./METRICS.md)

## License

This project was developed as a take-home assignment and prototype. Add an appropriate license before public redistribution.