import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  "Greater AI compute capacity within existing power limits",
  "Improved grid compatibility",
  "Better utilization of existing power infrastructure",
  "Reduced electrical infrastructure stress",
  "Reduced need for unnecessary infrastructure oversizing",
  "No GPU throttling",
];

export function Solution() {
  return (
    <section
      id="solution"
      className="relative scroll-mt-20 py-24 border-y border-border/40 bg-surface/50"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-widest text-primary">The Solution</p>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
              Start the ramp before the load arrives.
            </h2>
            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-white/80">
              <p>
                PREPEAK is an AI-powered predictive infrastructure layer designed to forecast
                electrical load fluctuations using approved operational signals, GPU telemetry,
                electrical data, and infrastructure operating constraints.
              </p>
              <p>
                With a target prediction horizon of 1-30 seconds, PREPEAK is designed to start
                raising grid draw before the load arrives, by charging batteries. When GPU power
                demand rises, the batteries cover the gap while the grid catches up. When the load
                drops, they absorb the excess while grid draw ramps down gradually.
              </p>
              <p>
                PREPEAK operates at the infrastructure layer without modifying or throttling GPU
                workloads.
              </p>
              <p>
                PREPEAK is designed to operate entirely on-premises, within the customer’s secure
                environment, without requiring cloud connectivity or the transfer of sensitive
                workload data.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass rounded-xl border-t-2 border-t-primary p-6">
              <h3 className="text-lg font-semibold">Key Benefits</h3>
              <ul className="mt-3 divide-y divide-border">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-foreground/90">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
