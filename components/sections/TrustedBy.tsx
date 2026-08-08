"use client";

import { motion } from "framer-motion";

const ITEMS = ["Open Source", "Developers", "Startups", "Students"];

export default function TrustedBy() {
  return (
    <section className="border-y border-border bg-surface/40 py-10">
      <div className="section">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4"
        >
          {ITEMS.map((item) => (
            <span
              key={item}
              className="font-mono text-sm uppercase tracking-[0.15em] text-muted/70"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
