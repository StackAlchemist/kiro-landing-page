"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Line = {
  text: string;
  delay: number;
  color?: string;
};

const LINES: Line[] = [
  { text: "$ kiro", delay: 0, color: "text-foreground" },
  { text: "✔ Runtime: Node.js", delay: 900, color: "text-blue-soft" },
  { text: "✔ Language: TypeScript", delay: 1250, color: "text-blue-soft" },
  { text: "✔ Framework: Express", delay: 1600, color: "text-blue-soft" },
  { text: "✔ Database: PostgreSQL", delay: 1950, color: "text-blue-soft" },
  { text: "✔ ORM: Prisma", delay: 2300, color: "text-blue-soft" },
  { text: "", delay: 2500 },
  {
    text: "✨ Project created successfully.",
    delay: 2750,
    color: "text-purple-soft",
  },
];

function TypedLine({ text, onDone }: { text: string; onDone?: () => void }) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (!text) {
      onDone?.();
      return;
    }
    let i = 0;
    const speed = text.startsWith("$") ? 55 : 10;
    const interval = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(interval);
        onDone?.();
      }
    }, speed);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return <span>{shown}</span>;
}

export default function Terminal() {
  const [visibleCount, setVisibleCount] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const timers = LINES.map((line, idx) =>
      setTimeout(() => setVisibleCount(idx + 1), line.delay)
    );
    const restart = setTimeout(() => setCycle((c) => c + 1), 6500);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(restart);
    };
  }, [cycle]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
      className="relative w-full max-w-lg"
    >
      <div className="absolute -inset-6 -z-10 rounded-[28px] bg-glow-blue-purple blur-2xl" />
      <div className="overflow-hidden rounded-xl border border-border bg-[#0B0D12] shadow-glow">
        <div className="flex items-center gap-2 border-b border-border bg-surface-2/60 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
          <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
          <span className="ml-3 font-mono text-xs text-muted">kiro — zsh</span>
        </div>
        <div className="min-h-[220px] px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
          {LINES.slice(0, visibleCount).map((line, idx) => {
            const isLast = idx === visibleCount - 1;
            return (
              <div key={`${cycle}-${idx}`} className={line.color ?? "text-foreground"}>
                {line.text === "" ? (
                  "\u00A0"
                ) : isLast ? (
                  <>
                    <TypedLine text={line.text} />
                    {idx === LINES.length - 1 ? null : (
                      <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-0.5 animate-blink bg-blue-soft align-middle" />
                    )}
                  </>
                ) : (
                  line.text
                )}
              </div>
            );
          })}
          {visibleCount === 0 && (
            <span className="inline-block h-4 w-[7px] animate-blink bg-blue-soft" />
          )}
        </div>
      </div>
    </motion.div>
  );
}
