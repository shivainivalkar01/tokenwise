
import { describe, it, expect } from "vitest";
import {
  calculateWorkloadCost,
  analyzeWorkloads,
  type Workload,
} from "./cost-engine";

const sampleWorkload: Workload = {
  id: 1,
  name: "Customer Support",
  provider: "DeepSeek",
  model: "DeepSeek V3",
  requests: "1000",
  inputTokens: "1000",
  outputTokens: "5000",
  task: "Customer support",
  quality: "Medium",
  cacheShare: "0",
  batchShare: "0",
};

describe("TokenWise Cost Engine", () => {
  it("calculates the basic workload cost correctly", () => {
    const result = calculateWorkloadCost(sampleWorkload);

    expect(result.currentCost).toBeCloseTo(5.77);
    expect(result.recommendedModel).toBe("DeepSeek V3");
  });

  it("recommends a cheaper model that meets the quality requirement", () => {
    const workload: Workload = {
      ...sampleWorkload,
      provider: "OpenAI",
      model: "GPT-4o",
      quality: "High",
    };

    const result = calculateWorkloadCost(workload);

    expect(result.recommendedModel).toBe("GPT-4.1");
    expect(result.modelSavings).toBeGreaterThan(0);
  });

  it("calculates prompt caching savings correctly", () => {
    const workload: Workload = {
      ...sampleWorkload,
      provider: "OpenAI",
      model: "GPT-4.1",
      quality: "High",
      cacheShare: "50",
    };

    const result = calculateWorkloadCost(workload);

    expect(result.cacheSavings).toBeCloseTo(0.75);
  });

  it("calculates batch processing savings correctly", () => {
    const workload: Workload = {
      ...sampleWorkload,
      provider: "OpenAI",
      model: "GPT-4.1",
      quality: "High",
      batchShare: "50",
    };

    const result = calculateWorkloadCost(workload);

    expect(result.batchSavings).toBeCloseTo(10.5);
  });

  it("applies caching, batch and Meterline discounts sequentially without double-counting", () => {
    const workload: Workload = {
      ...sampleWorkload,
      provider: "OpenAI",
      model: "GPT-4.1",
      quality: "High",
      cacheShare: "50",
      batchShare: "50",
    };

    const result = calculateWorkloadCost(workload);

    expect(result.cacheSavings).toBeCloseTo(0.75);
    expect(result.batchSavings).toBeCloseTo(10.3125);
    expect(result.meterlineSavings).toBeCloseTo(6.1875);
    expect(result.optimizedCost).toBeCloseTo(24.75);

    expect(result.optimizedCost).toBeGreaterThanOrEqual(0);
    expect(result.optimizedCost).toBeLessThan(result.currentCost);
  });

  it("calculates monthly and annual savings for multiple workloads", () => {
    const workloads = [
      sampleWorkload,
      {
        ...sampleWorkload,
        id: 2,
        name: "Content Generation",
        requests: "2000",
      },
    ];

    const result = analyzeWorkloads(workloads);

    expect(result.breakdown).toHaveLength(2);
    expect(result.currentMonthlySpend).toBeCloseTo(17.31);
    expect(result.annualSavings).toBeCloseTo(
      result.monthlySavings * 12
    );
  });

  it("rejects invalid percentage values above 100", () => {
    const workload: Workload = {
      ...sampleWorkload,
      cacheShare: "150",
    };

    expect(() => calculateWorkloadCost(workload)).toThrow(
      "Cache share cannot exceed 100%."
    );
  });

  it("rejects invalid quality requirements", () => {
    const workload: Workload = {
      ...sampleWorkload,
      quality: "Premium",
    };

    expect(() => calculateWorkloadCost(workload)).toThrow(
      "Invalid quality requirement."
    );
  });
});
