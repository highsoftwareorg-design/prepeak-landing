import { Reveal } from "./Reveal";
import musabImg from "@/assets/musab.jpg";
import muhammadImg from "@/assets/muhammad.jpg";

const team = [
  {
    name: "Musab Mahamid",
    role: "Founder & CEO",
    bio: "Electrical infrastructure specialist with extensive experience designing large-scale, mission-critical power systems for data centers.",
    image: musabImg,
    focus: "94% 40%",
  },
  {
    name: "Muhammad Wattad",
    role: "Co-Founder & CTO",
    bio: "Ph.D in AI & Computer Vision from the Technion. Previously at Intel, eBay, and Mobileye.",
    image: muhammadImg,
    focus: "86% 34%",
  },
];

export function Team() {
  return (
    <section id="team" className="relative scroll-mt-20 border-t border-border/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">The Team</p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
            Built at the Intersection of Critical Power and AI.
          </h2>
        </Reveal>

        <Reveal className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          {team.map((m) => (
            <div
              key={m.name}
              className="glass flex flex-col items-center gap-5 rounded-xl p-6 sm:flex-row"
            >
              <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full ring-1 ring-primary/40">
                {/* Zoom on the face so the caption baked into the photo stays out of the circle */}
                <img
                  src={m.image}
                  alt={m.name}
                  loading="lazy"
                  className="h-full w-full scale-[2] object-cover"
                  style={{ transformOrigin: m.focus }}
                />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="text-lg font-semibold">{m.name}</h3>
                <p className="text-sm font-semibold text-primary">{m.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{m.bio}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
