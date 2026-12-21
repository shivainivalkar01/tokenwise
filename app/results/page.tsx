
"use client";

import { useMemo, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  TrendingDown,
  DollarSign,
  BarChart3,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  analyzeWorkloads,
  type Workload,
} from "@/lib/cost-engine";

const COLORS = ["#34d399", "#60a5fa", "#a78bfa", "#f59e0b"];

function subscribeToStorage(callback: () => void) {
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener("storage", callback);
  };
}

function getStoredWorkloads() {
  return localStorage.getItem("tokenwise-workloads");
}

function getServerSnapshot() {
  return null;
}

export default function ResultsPage() {
  const saved = useSyncExternalStore(
    subscribeToStorage,
    getStoredWorkloads,
    getServerSnapshot
  );

  const { results, error } = useMemo(() => {
    if (saved === null) {
      return { results: null, error: "" };
    }

    if (!saved) {
      return {
        results: null,
        error: "No workload data found. Please add a workload first.",
      };
    }

    try {
      const workloads = JSON.parse(saved) as Workload[];

      return {
        results: analyzeWorkloads(workloads),
        error: "",
      };
    } catch (err) {
      return {
        results: null,
        error:
          err instanceof Error
            ? err.message
            : "Unable to calculate results.",
      };
    }
  }, [saved]);

  const money = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(value);

  if (error) {
    return (
      <main className="min-h-screen bg-[#080D19] p-8 text-white">
        <p className="text-red-400">{error}</p>

        <Link
          href="/analyser"
          className="mt-4 inline-block text-emerald-400"
        >
          Return to Analyzer
        </Link>
      </main>
    );
  }

  if (!results) {
    return (
      <main className="min-h-screen bg-[#080D19] p-8 text-white">
        Calculating results...
      </main>
    );
  }

  const comparisonData = [
    { name: "Current", cost: results.currentMonthlySpend },
    { name: "Optimized", cost: results.optimizedMonthlySpend },
  ];

  const savingsData = [
    {
      name: "Model",
      value: results.breakdown.reduce(
        (sum, item) => sum + item.modelSavings,
        0
      ),
    },
    {
      name: "Caching",
      value: results.breakdown.reduce(
        (sum, item) => sum + item.cacheSavings,
        0
      ),
    },
    {
      name: "Batch",
      value: results.breakdown.reduce(
        (sum, item) => sum + item.batchSavings,
        0
      ),
    },
    {
      name: "Meterline",
      value: results.breakdown.reduce(
        (sum, item) => sum + item.meterlineSavings,
        0
      ),
    },
  ].filter((item) => item.value > 0);

  return (
    <main className="min-h-screen bg-[#080D19] px-6 py-10 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/analyser"
          className="mb-8 flex items-center gap-2 text-sm text-gray-400 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to Analyzer
        </Link>

        <div className="mb-10">
          <p className="mb-2 text-sm font-medium text-emerald-400">
            COST ANALYSIS REPORT
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Your optimization results
          </h1>

          <p className="mt-2 text-gray-400">
            Estimated monthly LLM spending and optimization opportunities.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <DollarSign className="mb-4 text-gray-400" />
            <p className="text-sm text-gray-400">
              Current monthly spend
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              {money(results.currentMonthlySpend)}
            </h2>
          </div>

          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/5 p-6">
            <TrendingDown className="mb-4 text-emerald-400" />
            <p className="text-sm text-gray-400">
              Optimized monthly spend
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              {money(results.optimizedMonthlySpend)}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <BarChart3 className="mb-4 text-emerald-400" />
            <p className="text-sm text-gray-400">
              Estimated monthly savings
            </p>
            <h2 className="mt-2 text-3xl font-bold text-emerald-400">
              {money(results.monthlySavings)}
            </h2>
            <p className="mt-2 text-xs text-gray-500">
              {results.savingsPercentage.toFixed(1)}% potential savings
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#101827] p-6">
          <h2 className="text-xl font-semibold">
            Annual savings potential
          </h2>
          <p className="mt-3 text-3xl font-bold text-emerald-400">
            {money(results.annualSavings)}
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Estimated savings over 12 months if usage and pricing remain unchanged.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <h2 className="text-lg font-semibold">
              Monthly cost comparison
            </h2>
            <p className="mb-5 mt-1 text-sm text-gray-400">
              Current spend versus optimized spend.
            </p>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={comparisonData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#263244"
                  />
                  <XAxis dataKey="name" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip
                    formatter={(value) => money(Number(value))}
                    contentStyle={{
                      background: "#101827",
                      border: "1px solid #374151",
                    }}
                  />
                  <Bar
                    dataKey="cost"
                    fill="#34d399"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6">
            <h2 className="text-lg font-semibold">
              Savings by optimization
            </h2>
            <p className="mb-5 mt-1 text-sm text-gray-400">
              Estimated contribution from each lever.
            </p>

            {savingsData.length > 0 ? (
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={savingsData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={95}
                      label={({ name }) => name}
                    >
                      {savingsData.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => money(Number(value))}
                      contentStyle={{
                        background: "#101827",
                        border: "1px solid #374151",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="py-20 text-center text-sm text-gray-500">
                No savings opportunities identified.
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#101827]">
          <div className="border-b border-white/10 p-6">
            <h2 className="text-xl font-semibold">
              Workload breakdown
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/5 text-gray-400">
                <tr>
                  <th className="p-4">Workload</th>
                  <th className="p-4">Current model</th>
                  <th className="p-4">Recommended</th>
                  <th className="p-4">Current cost</th>
                  <th className="p-4">Optimized cost</th>
                </tr>
              </thead>

              <tbody>
                {results.breakdown.map((item, index) => (
                  <tr
                    key={`${item.name}-${index}`}
                    className="border-t border-white/10"
                  >
                    <td className="p-4 font-medium">{item.name}</td>
                    <td className="p-4 text-gray-400">
                      {item.currentModel}
                    </td>
                    <td className="p-4 text-emerald-400">
                      {item.recommendedModel}
                    </td>
                    <td className="p-4">
                      {money(item.currentCost)}
                    </td>
                    <td className="p-4 text-emerald-400">
                      {money(item.optimizedCost)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-[#101827] p-6">
          <h2 className="text-xl font-semibold">
            Optimization recommendations
          </h2>

          <div className="mt-5 space-y-4">
            {results.breakdown.map((item, index) => (
              <div
                key={`${item.name}-${index}`}
                className="border-b border-white/10 pb-4 last:border-0"
              >
                <p className="font-medium">{item.name}</p>
                <p className="mt-1 text-sm leading-6 text-gray-400">
                  {item.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/analyser"
            className="rounded-lg bg-emerald-400 px-5 py-3 font-semibold text-[#08111A] hover:bg-emerald-300"
          >
            Analyze another workload
          </Link>

          <button
            onClick={() => window.print()}
            className="rounded-lg border border-white/20 px-5 py-3 text-sm hover:bg-white/5"
          >
            Print report
          </button>
        </div>
      </div>
    </main>
  );
}
