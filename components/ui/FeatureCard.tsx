"use client";

import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="card group relative overflow-hidden p-6 transition-colors duration-300 hover:border-blue/40"
    >
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-blue/0 blur-2xl transition-colors duration-300 group-hover:bg-blue/10" />
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-blue-soft transition-colors duration-300 group-hover:border-blue/40 group-hover:text-blue-soft">
        <Icon size={18} strokeWidth={1.75} />
      </div>
      <h3 className="mb-1.5 text-base font-medium text-foreground">{title}</h3>
      <p className="text-sm leading-relaxed text-muted">{description}</p>
    </motion.div>
  );
}
