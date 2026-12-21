
export type Quality = "High" | "Medium" | "Low";

export interface Workload {
  id: number;
  name: string;
  provider: string;
  model: string;
  requests: string;
  inputTokens: string;
  outputTokens: string;
  task: string;
  quality: string;
  cacheShare: string;
  batchShare: string;
}

interface Model {
  provider: string;
  model: string;
  input: number;
  output: number;
  cachedInput?: number;
  batchDiscount?: number;
  tier: Quality;
}

// Prices are USD per 1 million tokens.
// Verify existing provider prices against their official pricing pages.
export const MODEL_PRICING: Model[] = [
  // OpenAI
  { provider: "OpenAI", model: "GPT-4o", input: 2.5, output: 10, cachedInput: 1.25, batchDiscount: 0.5, tier: "High" },
  { provider: "OpenAI", model: "GPT-4o mini", input: 0.15, output: 0.6, cachedInput: 0.075, batchDiscount: 0.5, tier: "Medium" },
  { provider: "OpenAI", model: "GPT-4.1", input: 2, output: 8, cachedInput: 0.5, batchDiscount: 0.5, tier: "High" },

  // Anthropic
  { provider: "Anthropic", model: "Claude Sonnet", input: 3, output: 15, cachedInput: 0.3, batchDiscount: 0.5, tier: "High" },
  { provider: "Anthropic", model: "Claude Haiku", input: 0.8, output: 4, cachedInput: 0.08, batchDiscount: 0.5, tier: "Medium" },
  { provider: "Anthropic", model: "Claude Opus", input: 15, output: 75, cachedInput: 1.5, batchDiscount: 0.5, tier: "High" },

  // Google Gemini
  { provider: "Gemini", model: "Gemini 2.5 Pro", input: 1.25, output: 10, tier: "High" },
  { provider: "Gemini", model: "Gemini 2.5 Flash", input: 0.3, output: 2.5, tier: "Medium" },
  { provider: "Gemini", model: "Gemini 2.0 Flash", input: 0.1, output: 0.4, tier: "Medium" },

  // Mistral
  { provider: "Mistral", model: "Mistral Large", input: 2, output: 6, tier: "High" },
  { provider: "Mistral", model: "Mistral Small", input: 0.2, output: 0.6, tier: "Medium" },

  // DeepSeek
  { provider: "DeepSeek", model: "DeepSeek V3", input: 0.27, output: 1.1, tier: "Medium" },
  { provider: "DeepSeek", model: "DeepSeek R1", input: 0.55, output: 2.19, tier: "High" },

  // Together AI - Hosted open-weight models
  // Official pricing: https://www.together.ai/pricing
  { provider: "Together AI", model: "GLM-5.3", input: 1.26, output: 3.96, cachedInput: 0.234, tier: "High" },
  { provider: "Together AI", model: "GLM-5.3 Flash", input: 0.15, output: 0.5, cachedInput: 0.03, tier: "Medium" },
  { provider: "Together AI", model: "Qwen3.5 9B", input: 0.17, output: 0.25, tier: "Low" },
];

export interface WorkloadCost {
  name: string;
  provider: string;
  currentModel: string;
  recommendedModel: string;
  currentCost: number;
  modelSavings: number;
  cacheSavings: number;
  batchSavings: number;
  meterlineSavings: number;
  optimizedCost: number;
  recommendation: string;
}

export interface CostAnalysis {
  currentMonthlySpend: number;
  optimizedMonthlySpend: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  breakdown: WorkloadCost[];
}

const METERLINE_DISCOUNT = 0.2;

function numberValue(value: string, label: string): number {
  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    throw new Error(`${label} must be a non-negative number.`);
  }

  return number;
}

function percentageValue(value: string, label: string): number {
  const number = numberValue(value, label);

  if (number > 100) {
    throw new Error(`${label} cannot exceed 100%.`);
  }

  return number / 100;
}

function getModel(provider: string, model: string): Model {
  const found = MODEL_PRICING.find(
    (item) => item.provider === provider && item.model === model
  );

  if (!found) {
    throw new Error(`Pricing not found for ${provider} ${model}.`);
  }

  return found;
}

function getRecommendedModel(current: Model, quality: string): Model {
  const tierOrder: Record<string, number> = {
    Low: 1,
    Medium: 2,
    High: 3,
  };

  const requiredTier = tierOrder[quality];

  if (!requiredTier) {
    throw new Error("Invalid quality requirement.");
  }

  const candidates = MODEL_PRICING.filter(
    (item) =>
      item.provider === current.provider &&
      tierOrder[item.tier] >= requiredTier
  );

  if (candidates.length === 0) {
    throw new Error(
      `No ${quality}-quality model available for ${current.provider}.`
    );
  }

  return candidates.reduce((best, item) => {
    const itemPrice = item.input + item.output;
    const bestPrice = best.input + best.output;

    return itemPrice < bestPrice ? item : best;
  });
}

export function calculateWorkloadCost(
  workload: Workload
): WorkloadCost {
  const requests = numberValue(workload.requests, "Requests");
  const inputTokens = numberValue(workload.inputTokens, "Input tokens");
  const outputTokens = numberValue(workload.outputTokens, "Output tokens");

  const cacheShare = percentageValue(
    workload.cacheShare,
    "Cache share"
  );

  const batchShare = percentageValue(
    workload.batchShare,
    "Batch share"
  );

  const current = getModel(workload.provider, workload.model);
  const recommended = getRecommendedModel(current, workload.quality);

  const inputMillions = (requests * inputTokens) / 1_000_000;
  const outputMillions = (requests * outputTokens) / 1_000_000;

  // Current monthly cost
  const currentCost =
    inputMillions * current.input +
    outputMillions * current.output;

  // Stage 1: Model optimization
  const modelCost =
    inputMillions * recommended.input +
    outputMillions * recommended.output;

  const modelSavings = Math.max(0, currentCost - modelCost);

  // Stage 2: Prompt caching
  const cachedInputPrice =
    recommended.cachedInput ?? recommended.input;

  const cacheSavings =
    inputMillions *
    cacheShare *
    (recommended.input - cachedInputPrice);

  const afterCache = Math.max(0, modelCost - cacheSavings);

  // Stage 3: Batch processing
  const batchDiscount = recommended.batchDiscount ?? 0;

  const batchSavings =
    afterCache * batchShare * batchDiscount;

  const afterBatch = Math.max(0, afterCache - batchSavings);

  // Stage 4: Optional Meterline scenario
  const meterlineSavings = afterBatch * METERLINE_DISCOUNT;

  const optimizedCost = Math.max(
    0,
    afterBatch - meterlineSavings
  );

  const recommendation = [
    recommended.model !== current.model
      ? `Consider ${recommended.model} within ${current.provider}.`
      : "Keep the current model for the selected quality requirement.",
    cacheShare > 0
      ? "Apply prompt caching to repeated input prefixes."
      : "",
    batchShare > 0
      ? "Batch eligible requests where latency allows."
      : "",
    "Meterline discount is an optional 20% scenario, subject to eligibility.",
  ]
    .filter(Boolean)
    .join(" ");

  return {
    name: workload.name,
    provider: workload.provider,
    currentModel: current.model,
    recommendedModel: recommended.model,
    currentCost,
    modelSavings,
    cacheSavings,
    batchSavings,
    meterlineSavings,
    optimizedCost,
    recommendation,
  };
}

export function analyzeWorkloads(
  workloads: Workload[]
): CostAnalysis {
  if (workloads.length === 0) {
    throw new Error("Add at least one workload.");
  }

  const breakdown = workloads.map(calculateWorkloadCost);

  const currentMonthlySpend = breakdown.reduce(
    (sum, item) => sum + item.currentCost,
    0
  );

  const optimizedMonthlySpend = breakdown.reduce(
    (sum, item) => sum + item.optimizedCost,
    0
  );

  const monthlySavings = Math.max(
    0,
    currentMonthlySpend - optimizedMonthlySpend
  );

  return {
    currentMonthlySpend,
    optimizedMonthlySpend,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercentage:
      currentMonthlySpend > 0
        ? (monthlySavings / currentMonthlySpend) * 100
        : 0,
    breakdown,
  };
}
