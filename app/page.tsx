
import Link from "next/link";
import {
  ArrowRight,
  Activity,
  Zap,
  ShieldCheck,
  BarChart3,
  BrainCircuit,
  Database,
  TrendingDown,
  CheckCircle2,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Smart Model Recommendations",
    description:
      "Discover lower-cost AI models that match your workload and quality requirements.",
  },
  {
    icon: TrendingDown,
    title: "Reduce API Spending",
    description:
      "Identify savings through model selection, prompt caching, batch processing and routing.",
  },
  {
    icon: BarChart3,
    title: "Transparent Cost Analysis",
    description:
      "Understand your current spending and compare it with an optimized AI infrastructure.",
  },
];

const steps = [
  ["01", "Describe your workload", "Enter your AI provider, model and usage details."],
  ["02", "Analyze your expenses", "Our deterministic engine evaluates optimization opportunities."],
  ["03", "Discover your savings", "Explore model recommendations and your potential savings."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080D18] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-slate-950">
            <Activity size={23} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight">
            Token<span className="text-emerald-400">Wise</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#features" className="transition hover:text-white">Features</a>
          <a href="#how-it-works" className="transition hover:text-white">How it works</a>
          <a href="#about" className="transition hover:text-white">About</a>
        </div>

        <Link
          href="/analyser"
          className="flex items-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
        >
          Analyze costs <ArrowRight size={16} />
        </Link>
      </nav>

      <section className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-20 md:grid-cols-2 md:pt-28">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 text-xs font-medium text-emerald-300">
            <Zap size={14} />
            INTELLIGENT LLM COST OPTIMIZATION
          </div>

          <h1 className="text-5xl font-semibold leading-[1.12] tracking-tight md:text-6xl lg:text-7xl">
            Make AI
            <br />
            <span className="text-emerald-400">cost less.</span>
            <br />
            Do more.
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-400 md:text-lg">
            Analyze your LLM spending, discover cost-efficient models,
            and unlock smarter ways to optimize your AI infrastructure.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/analyser"
              className="flex items-center gap-3 rounded-xl bg-emerald-400 px-7 py-4 font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-300"
            >
              Start free analysis <ArrowRight size={18} />
            </Link>
            <a
              href="#how-it-works"
              className="rounded-xl border border-white/10 px-7 py-4 font-medium text-slate-300 transition hover:border-white/30"
            >
              How it works
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-emerald-400" />
              Free analysis
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-emerald-400" />
              No login required
            </span>
          </div>
        </div>

        <div className="relative z-10">
          <div className="rounded-2xl border border-white/10 bg-[#101827] p-6 shadow-2xl shadow-emerald-950/20 md:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-sm font-semibold">Cost overview</p>
                <p className="mt-1 text-xs text-slate-500">Illustrative dashboard preview</p>
              </div>
              <div className="rounded-lg bg-emerald-400/10 p-2 text-emerald-400">
                <BarChart3 size={21} />
              </div>
            </div>

            <div className="py-8">
              <p className="text-sm text-slate-400">Potential monthly savings</p>
              <div className="mt-3 flex items-end gap-3">
                <h2 className="text-5xl font-semibold tracking-tight text-emerald-400">$1,240</h2>
                <span className="mb-2 text-sm text-emerald-300">Illustrative</span>
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-700">
                <div className="h-full w-[68%] rounded-full bg-emerald-400" />
              </div>
              <div className="mt-3 flex justify-between text-xs text-slate-500">
                <span>Current spending</span>
                <span>Optimized spending</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div className="rounded-xl bg-white/[0.03] p-4">
                <Database size={18} className="text-emerald-400" />
                <p className="mt-3 text-xl font-semibold">$2,000</p>
                <p className="mt-1 text-xs text-slate-500">Current monthly cost</p>
              </div>
              <div className="rounded-xl bg-white/[0.03] p-4">
                <TrendingDown size={18} className="text-emerald-400" />
                <p className="mt-3 text-xl font-semibold">$760</p>
                <p className="mt-1 text-xs text-slate-500">Illustrative optimized cost</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-t border-white/5 bg-[#0B1220] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
              Why TokenWise
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
              Better AI economics start with visibility.
            </h2>
            <p className="mt-5 leading-7 text-slate-400">
              Understand where your money goes and find opportunities to
              improve your AI infrastructure without compromising your needs.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="rounded-2xl border border-white/10 bg-[#101827] p-7 transition hover:-translate-y-1 hover:border-emerald-400/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
                    <Icon size={23} />
                  </div>
                  <h3 className="mt-7 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Simple process
          </p>
          <h2 className="mt-4 text-3xl font-semibold md:text-4xl">
            Three steps to smarter spending.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map(([number, title, description]) => (
            <div key={number} className="border-t border-emerald-400/30 pt-7">
              <p className="text-sm font-semibold text-emerald-400">{number}</p>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="px-6 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.05] p-8 md:flex-row md:items-center md:p-12">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Ready to optimize your AI costs?
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Start with your existing workload and discover potential savings.
            </p>
          </div>
          <Link
            href="/analyser"
            className="flex shrink-0 items-center gap-3 rounded-xl bg-emerald-400 px-6 py-4 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Analyze workload <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-slate-500 md:flex-row">
          <p>© 2026 TokenWise. Intelligent AI cost optimization.</p>
          <p>Built for smarter AI infrastructure.</p>
        </div>
      </footer>
    </main>
  );
}
