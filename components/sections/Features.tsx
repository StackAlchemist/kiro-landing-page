"use client";

import {
  Terminal,
  Layers,
  Rocket,
  Database,
  Package,
  Settings,
  FileText,
  Sparkles,
} from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import FeatureCard from "@/components/ui/FeatureCard";

const FEATURES = [
  {
    icon: Terminal,
    title: "Interactive CLI",
    description: "A guided, conversational setup that asks the right questions and skips the rest.",
  },
  {
    icon: Layers,
    title: "Multiple Runtimes",
    description: "Node.js, Python, and Go — pick the runtime your team already knows.",
  },
  {
    icon: Rocket,
    title: "Framework Templates",
    description: "Express, Fastify, NestJS, FastAPI, Flask, and Gin, ready out of the box.",
  },
  {
    icon: Database,
    title: "Database & ORM Setup",
    description: "PostgreSQL, MySQL, MongoDB and more, wired up with the ORM you prefer.",
  },
  {
    icon: Package,
    title: "Automatic Dependency Installation",
    description: "Kiro installs and locks every dependency, so the project runs on the first try.",
  },
  {
    icon: Settings,
    title: "Configuration Generation",
    description: "Environment files, linting, and tsconfig generated to match your stack.",
  },
  {
    icon: FileText,
    title: "README & LICENSE Generation",
    description: "Every project ships with documentation and licensing already in place.",
  },
  {
    icon: Sparkles,
    title: "Ready to Code",
    description: "No boilerplate left to write. Open the folder and start on the real problem.",
  },
];

export default function Features() {
  return (
    <section id="features" className="section py-24 sm:py-28">
      <SectionTitle
        eyebrow="Features"
        title="Everything a backend needs, none of the busywork"
        description="Kiro handles the parts of a new project that look the same every time, so you can spend your first hour writing logic instead of config."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, idx) => (
          <FeatureCard key={feature.title} index={idx} {...feature} />
        ))}
      </div>
    </section>
  );
}
