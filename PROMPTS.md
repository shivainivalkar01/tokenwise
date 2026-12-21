
# TokenWise - Prompt Documentation

## 1. Workload Intake

### Objective
Convert natural-language LLM workload descriptions into structured workload information.

### Expected Fields
- Workload name
- AI provider
- Model
- Monthly requests
- Average input tokens
- Average output tokens
- Task type
- Quality requirement

## 2. Current Implementation

The current prototype uses a deterministic, rule-based parser.

It identifies supported providers, models, workload metrics, task types and quality requirements using text matching.

It does not currently call an external LLM API.

## 3. Expected Structured Output

Example input:

"I use GPT-4o for customer support with 100000 requests, 1000 input tokens and 300 output tokens per request. High quality required."

Expected output:

- Provider: OpenAI
- Model: GPT-4o
- Requests: 100000
- Input tokens: 1000
- Output tokens: 300
- Task: Customer Support
- Quality: High

## 4. Validation

- Reject empty descriptions.
- Limit descriptions to 2000 characters.
- Validate extracted numeric values.
- Reject negative numbers.
- Allow users to review and edit extracted fields.

## 5. Future LLM Integration

A future version can use an LLM with a strict JSON schema to extract workload information.

The output must be validated before being accepted by the cost engine.
