"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";

const STEPS = [
  {
    number: "01",
    title: "Choose Runtime",
    description: "Node.js, Python, or Go — Kiro adapts every later prompt to fit.",
  },
  {
    number: "02",
    title: "Pick Framework",
    description: "Express, FastAPI, NestJS, and more, matched to your runtime.",
  },
  {
    number: "03",
    title: "Select Database & ORM",
    description: "Point Kiro at PostgreSQL, MongoDB, or SQLite and let it wire the ORM.",
  },
  {
    number: "04",
    title: "Start Building",
    description: "Dependencies installed, config generated, project ready to run.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section py-24 sm:py-28">
      <SectionTitle
        eyebrow="How it works"
        title="One command, four decisions"
        description="Kiro walks through the setup in the order a backend actually needs it."
      />

      <div className="relative mt-16">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-border lg:block" />
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col items-start gap-3 lg:items-center lg:text-center"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface font-mono text-sm text-blue-soft">
                {step.number}
              </span>
              <h3 className="text-base font-medium text-foreground">{step.title}</h3>
              <p className="max-w-[220px] text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
