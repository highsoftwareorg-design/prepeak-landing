import { Reveal } from "./Reveal";

const phases = [
  {
    n: "01",
    title: "Monitor",
    desc: "Collect approved operational signals, GPU telemetry and electrical data.",
  },
  {
    n: "02",
    title: "Predict",
    desc: "Forecast upcoming load changes, timing, magnitude and ramp rate.",
  },
  {
    n: "03",
    title: "Pre-ramp",
    desc: "Begin raising grid draw early, within site limits, by charging the batteries.",
  },
  {
    n: "04",
    title: "Bridge and absorb",
    desc: "Batteries supply the gap when load rises and absorb the excess when it falls.",
  },
];

const modes = [
  {
    title: "Start in shadow mode:",
    desc: "Read-only monitoring and forecasting, with no changes to live power systems or GPU workloads.",
  },
  {
    title: "Expand to active control:",
    desc: "Once validated and approved, integrate with compatible power systems under site-defined limits.",
  },
];

export function ProcessTimeline() {
  return (
    <section id="how" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">How It Works</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
            From reactive power management to predictive orchestration.
          </h2>
          <p className="mt-4 text-lg text-white/80">
            A predictive infrastructure layer designed for a 1-30 second forecast horizon.
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {phases.map((p) => (
              <li key={p.n} className="bg-card p-6">
                <span className="font-mono text-2xl font-semibold text-primary">{p.n}</span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{p.desc}</p>
              </li>
            ))}
          </ol>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {modes.map((m) => (
              <div key={m.title} className="border-l-4 border-primary bg-surface p-6">
                <h3 className="font-semibold">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{m.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
