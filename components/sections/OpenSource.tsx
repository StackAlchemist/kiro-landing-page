"use client";

import { motion } from "framer-motion";
import { Github, BookOpen } from "lucide-react";

export default function OpenSource() {
  return (
    <section id="open-source" className="section py-24 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="card mx-auto flex max-w-3xl flex-col items-center gap-6 px-8 py-14 text-center"
      >
        <span className="rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
          MIT Licensed
        </span>
        <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Free, open source, and built in public
        </h3>
        <p className="max-w-md text-balance text-muted">
          Kiro's source, templates, and roadmap are open on GitHub. Fork it,
          add a framework, or just read how it works.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://github.com/StackAlchemist/kiro"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <Github size={16} />
            GitHub
          </a>
          <a
            href="/docs"
            className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            <BookOpen size={16} />
            Documentation
          </a>
        </div>
      </motion.div>
    </section>
  );
}
