
import type { Workload } from "./cost-engine";

function extractNumber(
  text: string,
  pattern: RegExp,
  fieldName: string
): string | undefined {
  const match = text.match(pattern);

  if (!match) return undefined;

  const rawValue = match[1].replace(/,/g, "");
  const value = Number(rawValue);

  if (!Number.isSafeInteger(value) || value < 0) {
    throw new Error(`${fieldName} must be a valid non-negative number.`);
  }

  return value.toString();
}

export function parseWorkloadDescription(
  description: string
): Partial<Workload> {
  const text = description.trim();

  if (!text) {
    throw new Error("Please describe your workload.");
  }

  if (text.length > 2000) {
    throw new Error("Description must be under 2000 characters.");
  }

  const requests = extractNumber(
    text,
    /(-?[\d,]+)\s*(?:requests|calls|queries)/i,
    "Monthly requests"
  );

  const inputTokens = extractNumber(
    text,
    /(-?[\d,]+)\s+input\s+tokens?/i,
    "Input tokens"
  );

  const outputTokens = extractNumber(
    text,
    /(-?[\d,]+)\s+output\s+tokens?/i,
    "Output tokens"
  );

  const provider =
    /anthropic|claude/i.test(text) ? "Anthropic" :
    /gemini|google/i.test(text) ? "Gemini" :
    /mistral/i.test(text) ? "Mistral" :
    /deepseek/i.test(text) ? "DeepSeek" :
    /openai|gpt/i.test(text) ? "OpenAI" : undefined;

  const models: Record<string, string[]> = {
    OpenAI: ["GPT-4o", "GPT-4o mini", "GPT-4.1"],
    Anthropic: ["Claude Sonnet", "Claude Haiku", "Claude Opus"],
    Gemini: ["Gemini 2.5 Pro", "Gemini 2.5 Flash", "Gemini 2.0 Flash"],
    Mistral: ["Mistral Large", "Mistral Small"],
    DeepSeek: ["DeepSeek V3", "DeepSeek R1"],
  };

  const model = provider
    ? models[provider].find((item) =>
        text.toLowerCase().includes(item.toLowerCase())
      ) || models[provider][0]
    : undefined;

  const quality = /\bhigh\b/i.test(text)
    ? "High"
    : /\blow\b/i.test(text)
      ? "Low"
      : /\bmedium\b/i.test(text)
        ? "Medium"
        : undefined;

  const task = /support/i.test(text)
    ? "Customer Support"
    : /code|coding|programming/i.test(text)
      ? "Code Generation"
      : /summar/i.test(text)
        ? "Summarization"
        : /classif/i.test(text)
          ? "Classification"
          : /extract/i.test(text)
            ? "Data Extraction"
            : /content|writing/i.test(text)
              ? "Content Generation"
              : undefined;

  return {
    name: task || "Imported Workload",
    provider,
    model,
    requests,
    inputTokens,
    outputTokens,
    quality,
    task,
  };
}
