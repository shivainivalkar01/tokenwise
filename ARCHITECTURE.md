
# TokenWise – System Architecture

## 1. Project Overview

TokenWise is a web-based LLM workload cost analysis tool. It helps users estimate monthly AI model costs and explore possible cost optimization strategies.

## 2. Technology Stack

- **Frontend:** Next.js, React, TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **State Persistence:** Browser Local Storage

## 3. Application Structure

```text
tokenwise/
├── app/
│   ├── page.tsx
│   ├── analyzer/
│   │   └── page.tsx
│   └── results/
│       └── page.tsx
├── lib/
│   ├── cost-engine.ts
│   └── workload-parser.ts
├── public/
├── README.md
└── TESTS.md
```

## 4. Main Components

### Landing Page
Introduces TokenWise and provides access to the workload analyzer.

### Workload Analyzer
Allows users to:
- Add and manage multiple workloads.
- Enter model and usage information.
- Describe workloads in plain English.
- Review extracted workload information.

### Workload Parser
Uses rule-based text matching to identify supported providers, models, tasks, quality requirements and usage values.

### Cost Engine
Calculates estimated monthly costs using:
- Model pricing configuration.
- Model recommendations.
- Prompt caching assumptions.
- Batch processing assumptions.
- Meterline committed capacity discount assumptions.

### Results Dashboard
Displays:
- Current and optimized monthly cost.
- Estimated annual savings.
- Workload-level cost breakdown.
- Optimization recommendations.
- Cost comparison charts.

## 5. Data Flow

1. User enters workload information.
2. The analyzer validates the input.
3. Workloads are stored in browser Local Storage.
4. The results page reads the saved workloads.
5. The cost engine calculates estimated costs.
6. Results and optimization opportunities are displayed.

## 6. Current Limitations

- Workload data is stored locally in the browser.
- Pricing values require verification against current official provider pricing.
- Smart input uses rule-based parsing, not an LLM API.
- Results are estimates based on configured assumptions.
- Lead capture, transactional email and public report sharing are not currently implemented.

## 7. Future Improvements

- Integrate an LLM-powered workload intake system.
- Add verified and regularly updated provider pricing.
- Implement backend storage and public report sharing.
- Add lead capture and email notifications.
- Add automated testing and CI workflows.

 
