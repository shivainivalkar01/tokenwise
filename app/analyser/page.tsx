
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Trash2,
  BarChart3,
  Sparkles,
  Zap,
  Info,
  WandSparkles,
} from "lucide-react";
import { parseWorkloadDescription } from "../../lib/workload-parser";

type Workload = {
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
};

const initialWorkload: Workload = {
  id: 1,
  name: "Customer Support",
  provider: "OpenAI",
  model: "GPT-4o",
  requests: "100000",
  inputTokens: "1000",
  outputTokens: "300",
  task: "Customer Support",
  quality: "High",
  cacheShare: "30",
  batchShare: "20",
};

const providers: Record<string, string[]> = {
  OpenAI: ["GPT-4o", "GPT-4o mini", "GPT-4.1"],
  Anthropic: ["Claude Sonnet", "Claude Haiku", "Claude Opus"],
  Gemini: ["Gemini 2.5 Pro", "Gemini 2.5 Flash", "Gemini 2.0 Flash"],
  Mistral: ["Mistral Large", "Mistral Small"],
  DeepSeek: ["DeepSeek V3", "DeepSeek R1"],
  "Together AI": ["GLM-5.3", "GLM-5.3 Flash", "Qwen3.5 9B"],
};

export default function AnalyzerPage() {
  const router = useRouter();

  const [workloads, setWorkloads] = useState<Workload[]>([
    initialWorkload,
  ]);

  const [description, setDescription] = useState("");
  const [parseMessage, setParseMessage] = useState("");
  const [parseError, setParseError] = useState("");

  const updateWorkload = (
    id: number,
    field: keyof Workload,
    value: string
  ) => {
    setWorkloads((current) =>
      current.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addWorkload = () => {
    setWorkloads((current) => [
      ...current,
      {
        ...initialWorkload,
        id: Date.now(),
        name: `Workload ${current.length + 1}`,
      },
    ]);
  };

  const removeWorkload = (id: number) => {
    if (workloads.length === 1) return;

    setWorkloads((current) =>
      current.filter((item) => item.id !== id)
    );
  };

  const handleExtract = () => {
    setParseError("");
    setParseMessage("");

    try {
      const parsed = parseWorkloadDescription(description);

      const provider =
        parsed.provider && providers[parsed.provider]
          ? parsed.provider
          : initialWorkload.provider;

      const model =
        parsed.model && providers[provider].includes(parsed.model)
          ? parsed.model
          : providers[provider][0];

      const newWorkload: Workload = {
        id: Date.now(),
        name: parsed.name || "Imported Workload",
        provider,
        model,
        requests: parsed.requests ?? "0",
        inputTokens: parsed.inputTokens ?? "0",
        outputTokens: parsed.outputTokens ?? "0",
        task: parsed.task || initialWorkload.task,
        quality: parsed.quality || initialWorkload.quality,
        cacheShare: "0",
        batchShare: "0",
      };

      setWorkloads((current) => [...current, newWorkload]);

      setParseMessage(
        "Workload extracted! Review and edit the fields below."
      );

      setDescription("");
    } catch (error) {
      setParseError(
        error instanceof Error
          ? error.message
          : "Unable to extract workload."
      );
    }
  };

  const handleAnalyze = () => {
    for (const [index, workload] of workloads.entries()) {
      if (!workload.name.trim()) {
        alert(`Please enter a name for workload ${index + 1}.`);
        return;
      }

      const numericFields = [
        { label: "Monthly requests", value: workload.requests },
        { label: "Average input tokens", value: workload.inputTokens },
        { label: "Average output tokens", value: workload.outputTokens },
        { label: "Repeated prefix share", value: workload.cacheShare },
        { label: "Batchable requests", value: workload.batchShare },
      ];

      for (const field of numericFields) {
        const value = field.value.trim();
        const number = Number(value);

        if (
          value === "" ||
          !Number.isFinite(number) ||
          number < 0
        ) {
          alert(
            `Please enter a valid non-negative number for ${field.label} in "${workload.name}".`
          );
          return;
        }
      }

      if (
        Number(workload.cacheShare) > 100 ||
        Number(workload.batchShare) > 100
      ) {
        alert(
          `Cache share and batch share must be between 0 and 100 in "${workload.name}".`
        );
        return;
      }

      if (!providers[workload.provider]?.includes(workload.model)) {
        alert(`Please select a valid model for "${workload.name}".`);
        return;
      }
    }

    localStorage.setItem(
      "tokenwise-workloads",
      JSON.stringify(workloads)
    );

    router.push("/results");
  };

  return (
    <main className="min-h-screen bg-[#080D19] text-white">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Token<span className="text-emerald-400">Wise</span>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft size={16} /> Back to home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-10">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
            <Sparkles size={14} /> COST OPTIMIZATION ENGINE
          </div>

          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            Analyze your LLM workloads
          </h1>

          <p className="mt-3 max-w-2xl text-gray-400">
            Add your AI workloads, configure usage patterns, and discover
            opportunities to reduce your monthly LLM spending.
          </p>
        </div>

        <div className="mb-10 rounded-2xl border border-emerald-400/20 bg-[#101827] p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-400/10 p-2 text-emerald-300">
              <WandSparkles size={20} />
            </div>

            <div>
              <h2 className="font-semibold">Smart Workload Input</h2>
              <p className="text-xs text-gray-400">
                Describe your workload in plain English.
              </p>
            </div>
          </div>

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Example: I use GPT-4o for customer support with 100000 requests, 1000 input tokens and 300 output tokens per request. High quality required."
            rows={4}
            className="w-full resize-y rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-emerald-400"
          />

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-gray-500">
              Prototype parser: automatically detects supported workload details.
            </p>

            <button
              onClick={handleExtract}
              disabled={!description.trim()}
              className="flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#08111A] transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Sparkles size={16} /> Extract Workload
            </button>
          </div>

          {parseMessage && (
            <p className="mt-4 text-sm text-emerald-300">
              {parseMessage}
            </p>
          )}

          {parseError && (
            <p className="mt-4 text-sm text-red-400">
              {parseError}
            </p>
          )}
        </div>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Your workloads</h2>
            <p className="mt-1 text-sm text-gray-500">
              Review and edit your workload configurations.
            </p>
          </div>

          <button
            onClick={addWorkload}
            className="flex items-center gap-2 rounded-lg border border-emerald-400/30 px-4 py-2.5 text-sm font-medium text-emerald-300 transition hover:bg-emerald-400/10"
          >
            <Plus size={16} /> Add workload
          </button>
        </div>

        <div className="space-y-6">
          {workloads.map((workload, index) => (
            <div
              key={workload.id}
              className="rounded-2xl border border-white/10 bg-[#101827] p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-sm font-semibold text-emerald-300">
                    {index + 1}
                  </div>

                  <div>
                    <h3 className="font-semibold">{workload.name}</h3>
                    <p className="text-xs text-gray-500">
                      Workload configuration
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => removeWorkload(workload.id)}
                  disabled={workloads.length === 1}
                  className="rounded-lg p-2 text-gray-500 transition hover:bg-red-400/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-30"
                  aria-label="Remove workload"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Workload name
                  </label>
                  <input
                    value={workload.name}
                    onChange={(e) =>
                      updateWorkload(workload.id, "name", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                    placeholder="e.g. Customer Support"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Task type
                  </label>
                  <select
                    value={workload.task}
                    onChange={(e) =>
                      updateWorkload(workload.id, "task", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  >
                    <option>Customer Support</option>
                    <option>Code Generation</option>
                    <option>Content Generation</option>
                    <option>Data Extraction</option>
                    <option>Summarization</option>
                    <option>Classification</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    AI Provider
                  </label>
                  <select
                    value={workload.provider}
                    onChange={(e) => {
                      const selectedProvider = e.target.value;

                      setWorkloads((current) =>
                        current.map((item) =>
                          item.id === workload.id
                            ? {
                                ...item,
                                provider: selectedProvider,
                                model: providers[selectedProvider][0],
                              }
                            : item
                        )
                      );
                    }}
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  >
                    {Object.keys(providers).map((provider) => (
                      <option key={provider} value={provider}>
                        {provider}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Model
                  </label>
                  <select
                    value={workload.model}
                    onChange={(e) =>
                      updateWorkload(workload.id, "model", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  >
                    {providers[workload.provider].map((model) => (
                      <option key={model} value={model}>
                        {model}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Monthly requests
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={workload.requests}
                    onChange={(e) =>
                      updateWorkload(workload.id, "requests", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Average input tokens per request
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={workload.inputTokens}
                    onChange={(e) =>
                      updateWorkload(workload.id, "inputTokens", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Average output tokens per request
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={workload.outputTokens}
                    onChange={(e) =>
                      updateWorkload(workload.id, "outputTokens", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Quality requirement
                  </label>
                  <select
                    value={workload.quality}
                    onChange={(e) =>
                      updateWorkload(workload.id, "quality", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Repeated prefix share (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={workload.cacheShare}
                    onChange={(e) =>
                      updateWorkload(workload.id, "cacheShare", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm text-gray-300">
                    Batchable requests (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={workload.batchShare}
                    onChange={(e) =>
                      updateWorkload(workload.id, "batchShare", e.target.value)
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#080D19] px-4 py-3 text-sm outline-none focus:border-emerald-400"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-blue-400/20 bg-blue-400/5 p-4">
          <div className="flex gap-3">
            <Info className="mt-0.5 shrink-0 text-blue-300" size={18} />
            <div>
              <p className="text-sm font-medium text-blue-200">
                Your workload data stays in your browser
              </p>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                Your workload entries are saved locally in your browser before analysis.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-6 sm:flex-row">
          <div>
            <p className="font-semibold">Ready to optimize?</p>
            <p className="mt-1 text-sm text-gray-400">
              Analyze your workloads and explore cost-saving opportunities.
            </p>
          </div>

          <button
            onClick={handleAnalyze}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 font-semibold text-[#08111A] transition hover:bg-emerald-300 sm:w-auto"
          >
            <BarChart3 size={18} /> Analyze workloads <Zap size={16} />
          </button>
        </div>
      </section>
    </main>
  );
}
