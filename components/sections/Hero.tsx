"use client";

import { motion } from "framer-motion";
import { ArrowRight, Github, Copy, Check } from "lucide-react";
import Terminal from "@/components/ui/Terminal";
import { useState } from "react";

export default function Hero() {

  const [copied, setCopied] = useState(false);

const copyCommand = async () => {
  try {
    await navigator.clipboard.writeText("pip install kiro-cli");
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  } catch (err) {
    console.error("Failed to copy:", err);
  }
};

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid-fade" />
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-blue/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 top-40 h-80 w-80 rounded-full bg-purple/10 blur-[110px]" />

      <div className="section relative grid grid-cols-1 items-center gap-14 py-24 sm:py-28 lg:grid-cols-2 lg:gap-10 lg:py-32">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-soft" />
            v1.0.2 — open source CLI
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Stop setting up.
            <br />
            <span className="text-gradient">Start building.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-lg text-balance text-lg leading-relaxed text-muted"
          >
            Kiro is an intelligent CLI scaffolding tool that generates
            production-ready backend projects in seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#get-started"
              className="group flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Get Started
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="https://github.com/StackAlchemist/kiro"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface"
            >
              <Github size={16} />
              View GitHub
            </a>
          </motion.div>

          <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.6, delay: 0.4 }}
  className="mt-8 inline-flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 font-mono text-sm"
>
  <span className="text-foreground">pip install kiro-cli</span>

  <button
    onClick={copyCommand}
    className="flex items-center gap-1 text-muted transition-colors hover:text-foreground"
    aria-label="Copy install command"
  >
    {copied ? (
      <>
        <Check size={16} className="text-green-500" />
        <span className="text-green-500">Copied</span>
      </>
    ) : (
      <>
        <Copy size={16} />
        <span>Copy</span>
      </>
    )}
  </button>
</motion.div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Terminal />
        </div>
      </div>
    </section>
  );
}
