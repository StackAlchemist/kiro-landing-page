"use client";

import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface/30 py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 rounded-full bg-glow-blue-purple blur-3xl" />
      <div className="section relative flex flex-col items-center text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-balance text-3xl font-medium leading-tight tracking-tight text-gradient sm:text-4xl lg:text-5xl"
        >
          &ldquo;Stop setting up. Start building.&rdquo;
        </motion.blockquote>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 max-w-2xl text-balance leading-relaxed text-muted"
        >
          Every new backend starts the same way: choosing a runtime, wiring a
          database, writing the same config files by hand. Kiro removes that
          repetition entirely, so the first thing you build is the thing that
          actually matters.
        </motion.p>
      </div>
    </section>
  );
}
