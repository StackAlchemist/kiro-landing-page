"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/ui/SectionTitle";

const CATEGORIES = [
  {
    label: "Runtimes & Frameworks",
    items: ["Node.js", "Express", "Fastify", "NestJS", "Python", "FastAPI", "Flask", "Go", "Gin"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"],
  },
  {
    label: "ORMs & Data Layers",
    items: ["Prisma", "Drizzle", "SQLAlchemy", "MongoEngine", "Peewee", "GORM"],
  },
];

export default function TechGrid() {
  return (
    <section id="tech" className="section py-24 sm:py-28">
      <SectionTitle
        eyebrow="Supported technologies"
        title="Bring the stack you already trust"
        description="Kiro doesn't invent new tooling — it configures the frameworks, databases, and ORMs teams already ship with."
      />

      <div className="mt-14 flex flex-col gap-10">
        {CATEGORIES.map((category, catIdx) => (
          <div key={category.label}>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted">
              {category.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {category.items.map((item, idx) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: (catIdx * 3 + idx) * 0.02 }}
                  className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-blue/40 hover:text-foreground"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
