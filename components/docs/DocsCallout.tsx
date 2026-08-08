import { Info, Lightbulb, AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type CalloutType = "info" | "tip" | "warning" | "success";

const STYLES: Record<
  CalloutType,
  { icon: typeof Info; label: string; classes: string; iconClasses: string }
> = {
  info: {
    icon: Info,
    label: "Info",
    classes: "border-blue/25 bg-blue/[0.06]",
    iconClasses: "text-blue-soft",
  },
  tip: {
    icon: Lightbulb,
    label: "Tip",
    classes: "border-purple/25 bg-purple/[0.06]",
    iconClasses: "text-purple-soft",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    classes: "border-amber-500/25 bg-amber-500/[0.06]",
    iconClasses: "text-amber-400",
  },
  success: {
    icon: CheckCircle2,
    label: "Success",
    classes: "border-emerald-500/25 bg-emerald-500/[0.06]",
    iconClasses: "text-emerald-400",
  },
};

export default function DocsCallout({
  type = "info",
  title,
  children,
}: {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}) {
  const style = STYLES[type];
  const Icon = style.icon;

  return (
    <div
      className={cn("my-5 flex gap-3 rounded-xl border px-4 py-3.5", style.classes)}
      role="note"
    >
      <Icon size={18} className={cn("mt-0.5 shrink-0", style.iconClasses)} />
      <div className="text-sm leading-relaxed text-foreground/90">
        <p className="mb-0.5 font-medium text-foreground">{title ?? style.label}</p>
        <div className="text-muted [&_a]:text-foreground [&_a]:underline [&_code]:rounded [&_code]:bg-surface-2 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs">
          {children}
        </div>
      </div>
    </div>
  );
}
