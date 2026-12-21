
# TokenWise – Pricing Sources

## 1. Overview

TokenWise uses model pricing estimates expressed in USD per 1 million tokens.

Pricing can change over time. Always verify the latest rates on the official provider pages before using the calculator for production decisions.

## 2. Official Provider Pricing References

| Provider | Official Pricing Source |
|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing |
| Anthropic | https://www.anthropic.com/pricing |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing |
| Mistral | https://docs.mistral.ai/inference/pricing |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing/ |
| Together AI | https://www.together.ai/pricing |

## 3. Pricing Methodology

The cost engine estimates token costs using:

- Input tokens per request.
- Output tokens per request.
- Monthly request volume.
- Configured model pricing.
- Estimated cached input share.
- Estimated batch processing share.

## 4. Important Assumptions

- Prices are represented in USD.
- Pricing is configured locally in the cost engine.
- Actual provider billing may vary by model version, region, usage tier and additional features.
- Caching and batch discounts depend on provider eligibility and usage conditions.
- Meterline's 20% committed capacity discount is an assignment assumption, not a verified provider discount.

## 5. Pricing Limitations

The current pricing configuration is a prototype and has not yet been reconciled against every latest official provider rate.

Users should verify current pricing before making purchasing or infrastructure decisions.

**Last reviewed:** December 21, 2026
