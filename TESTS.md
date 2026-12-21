
# TokenWise – Testing Documentation

## 1. Testing Overview

TokenWise uses a deterministic cost engine and a rule-based workload parser.

Automated testing is implemented using Vitest. The cost engine test suite verifies pricing calculations, optimization strategies, model recommendations and input validation.

## 2. Automated Cost Engine Tests

Test file: `lib/cost-engine.test.ts`

Framework: Vitest 3.2.4

| Test | Scenario | Expected Result | Status |
|---|---|---|---|
| C1 | Calculate cost with valid input and output tokens | Monthly cost is calculated correctly | PASS |
| C2 | Compare current model with a cheaper eligible model | Quality requirements are respected | PASS |
| C3 | Apply prompt caching | Cached input savings are calculated correctly | PASS |
| C4 | Apply batch processing | Batch discount is calculated correctly | PASS |
| C5 | Apply caching, batch and Meterline discounts | Sequential calculations without double-counting | PASS |
| C6 | Analyze multiple workloads | Monthly and annual savings are calculated | PASS |
| C7 | Cache percentage exceeds 100 | Invalid percentage is rejected | PASS |
| C8 | Invalid quality requirement | Validation error is thrown | PASS |

### Automated Test Results

- Test files: 1 passed
- Tests executed: 8
- Tests passed: 8
- Tests failed: 0

Command:

```bash
npm run test
```

Result: All 8 automated tests passed.

## 3. Input Validation Test Scenarios

| Test | Scenario | Expected Result |
|---|---|---|
| V1 | Empty workload name | Validation error where enforced by the input form |
| V2 | Negative request or token value | Cost engine rejects negative values |
| V3 | Invalid numeric input | Cost engine rejects non-numeric values |
| V4 | Cache or batch percentage above 100 | Cost engine rejects invalid percentages |
| V5 | Valid workload configuration | Workload proceeds to analysis |

Note: C7 and C8 are covered by automated tests. The remaining scenarios are documented for manual verification.

## 4. Smart Workload Parser Test Scenarios

| Test | Scenario | Expected Result |
|---|---|---|
| P1 | Description contains GPT-4o and request details | Supported provider, model and numeric fields are extracted |
| P2 | Description contains Claude Sonnet and code generation | Anthropic, model and task are detected |
| P3 | Empty description | Parser returns an error |
| P4 | Description exceeds 2000 characters | Parser rejects the input, if enforced |

These are documented test scenarios, not claims of automated execution.

## 5. Manual Testing Checklist

- [ ] Add a workload.
- [ ] Edit workload fields.
- [ ] Remove a workload.
- [ ] Extract a workload using plain-English input.
- [ ] Verify invalid input validation.
- [ ] Analyze valid workloads.
- [ ] Verify results page calculations.
- [ ] Check responsive layout.

## 6. Project Quality Checks

| Check | Command | Verified Result |
|---|---|---|
| ESLint | `npm run lint` | Passed |
| Production build | `npm run build` | Passed |
| Automated tests | `npm run test` | 8/8 passed |

## 7. Testing Limitations

The current Smart Workload Input uses deterministic pattern matching rather than an external LLM API.

Therefore, parser tests are not LLM schema-validation tests.

The automated test suite currently focuses on the deterministic cost engine. Manual UI scenarios and parser scenarios are documented separately and should not be interpreted as completed automated tests.

The pricing values and model quality tiers are prototype assumptions and should be verified against official provider pricing and model capabilities before production use.
