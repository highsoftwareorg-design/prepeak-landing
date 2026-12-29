import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { ProcessTimeline } from "@/components/ProcessTimeline";

import { Team } from "@/components/Team";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { Highlights } from "@/components/Highlights";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PREPEAK.ai — Predictive Power Orchestration for AI Data Centers" },
      {
        name: "description",
        content:
          "PREPEAK is designed to anticipate GPU-driven power fluctuations before they occur, helping AI data centers unlock greater compute capacity without throttling GPU workloads.",
      },
      { property: "og:title", content: "PREPEAK.ai — We act before the peak" },
      {
        property: "og:description",
        content: "More AI compute from existing power infrastructure.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="min-h-screen bg-background bg-app-grid text-foreground"
    >
      <Navbar />
      <main id="main-content">
        <Hero />
        <Highlights />
        <Problem />
        <Solution />
        <ProcessTimeline />
        <Team />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </motion.div>
  );
}
