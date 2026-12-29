import { CircleCheck } from "lucide-react";

const highlights = [
  "U.S. Granted Patent",
  "On-Premises Architecture",
  "Starts in Read-Only Shadow Mode",
  "No GPU Workload Throttling",
];

export function Highlights() {
  return (
    <section aria-label="Highlights" className="border-y border-border/60 bg-surface/60">
      <ul className="mx-auto grid max-w-7xl gap-4 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h) => (
          <li key={h} className="flex items-center gap-3 text-sm font-semibold">
            <CircleCheck className="h-5 w-5 shrink-0 text-primary" />
            {h}
          </li>
        ))}
      </ul>
    </section>
  );
}
