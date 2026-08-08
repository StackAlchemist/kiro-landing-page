import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdjacentDocs } from "@/lib/docs-nav";

export default function DocsPagination({ currentHref }: { currentHref: string }) {
  const { prev, next } = getAdjacentDocs(currentHref);

  if (!prev && !next) return null;

  return (
    <div className="mt-14 flex items-center justify-between gap-4 border-t border-border pt-6">
      {prev ? (
        <Link
          href={prev.href}
          className="group flex max-w-[45%] flex-col items-start gap-1 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-blue/40"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" />
            Previous
          </span>
          <span className="truncate text-sm font-medium text-foreground">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}

      {next ? (
        <Link
          href={next.href}
          className="group flex max-w-[45%] flex-col items-end gap-1 rounded-xl border border-border bg-surface px-4 py-3 text-right transition-colors hover:border-blue/40"
        >
          <span className="flex items-center gap-1.5 text-xs text-muted">
            Next
            <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
          </span>
          <span className="truncate text-sm font-medium text-foreground">{next.title}</span>
        </Link>
      ) : (
        <span />
      )}
    </div>
  );
}
