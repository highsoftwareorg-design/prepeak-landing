import { Diamond } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  "Grid ramp-rate constraints",
  "Underutilized power capacity",
  "Increased infrastructure stress",
  "Higher infrastructure costs",
  "Limitations on AI compute expansion",
];

export function Problem() {
  return (
    <section id="problem" className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-12 lg:grid-cols-[3fr_2fr]">
          <Reveal>
            <p className="text-xs font-mono uppercase tracking-widest text-primary">The Problem</p>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
              AI workloads are changing the rules of power infrastructure.
            </h2>
            <div className="mt-8 space-y-5 text-base md:text-lg leading-relaxed text-white/80">
              <p>
                Modern AI data centers experience rapid, synchronized increases and decreases in
                electrical demand as thousands of GPUs operate together.
              </p>
              <p>
                These fluctuations create a growing mismatch between the dynamic power demands of AI
                computing and the operating constraints of electrical grids and critical power
                infrastructure.
              </p>
              <p>
                Without advance visibility, operators may be forced to maintain additional power
                reserves or oversize infrastructure, limiting the amount of AI compute they can
                deploy.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="glass rounded-xl border-t-2 border-t-primary p-6">
              <h3 className="text-lg font-semibold">The Result</h3>
              <ul className="mt-3 divide-y divide-border">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3 text-foreground/90">
                    <Diamond className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal>
          <p className="mt-14 max-w-4xl border-l-4 border-primary pl-6 text-xl md:text-2xl font-semibold leading-relaxed">
            The challenge is not just how much power AI consumes, but how quickly its demand
            changes.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
