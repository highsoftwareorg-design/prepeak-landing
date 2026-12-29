import { motion } from "framer-motion";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-new.png";
import serverRoom from "@/assets/server-room-hero.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 min-h-[85vh] flex items-center isolate">
      {/* Server room background */}
      <div className="absolute inset-0 -z-20" aria-hidden>
        <img
          src={serverRoom}
          alt=""
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover object-center opacity-100 brightness-[0.45] saturate-[0.55]"
          width={1920}
          height={1080}
        />

        {/* Flickering LED dots scattered along server racks */}
        <ServerLeds />

        {/* Soft overlays for legibility while keeping the room visible */}
        <div className="absolute inset-0 bg-background/55" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-background/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-background via-background/80 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-5xl px-6 text-center w-full">
        <Reveal>
          <img src={logo} alt="PREPEAK" className="mx-auto h-24 md:h-32 w-auto" />

          <h1 className="mt-8 text-balance text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
            More AI Compute from{" "}
            <span className="block text-primary">Existing Power Infrastructure.</span>
          </h1>

          <p className="mt-6 text-lg md:text-2xl font-semibold text-white">
            Predictive Power Orchestration for AI Data Centers.
          </p>

          <p className="mx-auto mt-5 max-w-3xl text-pretty text-base md:text-lg leading-relaxed text-white/80">
            PREPEAK is designed to anticipate GPU-driven power fluctuations before they occur,
            enabling data centers to prepare their power infrastructure, improve grid compatibility,
            and unlock greater compute capacity - without throttling GPU workloads.
          </p>

          <Button asChild size="lg" className="mt-8 h-12 px-8 text-base font-semibold">
            <a href="#contact">Request a Pilot</a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function ServerLeds() {
  // Hand-placed positions roughly aligned to server racks; deterministic so SSR matches
  const leds = [
    { x: 8, y: 38, d: 1.6, h: 142 },
    { x: 8, y: 46, d: 2.2, h: 142 },
    { x: 8, y: 54, d: 1.9, h: 150 },
    { x: 8, y: 62, d: 2.6, h: 142 },
    { x: 18, y: 36, d: 1.8, h: 142 },
    { x: 18, y: 48, d: 2.4, h: 150 },
    { x: 18, y: 60, d: 2.0, h: 142 },
    { x: 28, y: 40, d: 2.2, h: 142 },
    { x: 28, y: 52, d: 1.7, h: 150 },
    { x: 28, y: 64, d: 2.5, h: 142 },
    { x: 72, y: 38, d: 2.1, h: 142 },
    { x: 72, y: 50, d: 1.9, h: 142 },
    { x: 72, y: 62, d: 2.3, h: 150 },
    { x: 82, y: 40, d: 1.8, h: 142 },
    { x: 82, y: 52, d: 2.6, h: 142 },
    { x: 82, y: 64, d: 2.0, h: 150 },
    { x: 92, y: 42, d: 2.2, h: 142 },
    { x: 92, y: 56, d: 1.7, h: 142 },
    { x: 48, y: 30, d: 1.5, h: 142 },
    { x: 52, y: 32, d: 1.5, h: 150 },
  ];
  return (
    <div className="absolute inset-0 pointer-events-none mix-blend-screen">
      {leds.map((l, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            width: 6,
            height: 6,
            background: `oklch(0.86 0.2 ${l.h})`,
            boxShadow: `0 0 10px 2px oklch(0.86 0.2 ${l.h} / 0.9), 0 0 24px 6px oklch(0.82 0.21 ${l.h} / 0.5)`,
          }}
          animate={{ opacity: [0.15, 1, 0.3, 0.95, 0.2], scale: [0.9, 1.15, 1, 1.1, 0.9] }}
          transition={{
            duration: l.d + 1.6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: (i % 7) * 0.35,
          }}
        />
      ))}

      {/* Occasional fast blink — diagnostic LEDs */}
      {[
        { x: 14, y: 44 },
        { x: 24, y: 56 },
        { x: 76, y: 46 },
        { x: 88, y: 58 },
      ].map((l, i) => (
        <motion.span
          key={`blink-${i}`}
          className="absolute rounded-full"
          style={{
            left: `${l.x}%`,
            top: `${l.y}%`,
            width: 4,
            height: 4,
            background: "oklch(0.9 0.22 142)",
            boxShadow: "0 0 8px 2px oklch(0.86 0.2 142 / 0.9)",
          }}
          animate={{ opacity: [0, 1, 0, 0, 1, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: i * 0.6 }}
        />
      ))}
    </div>
  );
}
