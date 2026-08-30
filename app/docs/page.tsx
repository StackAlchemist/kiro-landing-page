import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DocsSearch from "@/components/docs/DocsSearch";
import { DOCS_NAV } from "@/lib/docs-nav";

const POPULAR = ["/docs/getting-started", "/docs/installation", "/docs/commands"];

export default function DocsHomePage() {
  const popularDocs = POPULAR.map((href) => DOCS_NAV.find((d) => d.href === href)!);

  return (
    <div>
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-purple-soft" />
        v1.0.2 docs
      </span>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Documentation
      </h1>
      <p className="mt-3 max-w-xl text-balance text-muted sm:text-lg">
        Everything you need to start building with Kiro.
      </p>

      <div className="mt-8 max-w-lg">
        <DocsSearch full />
      </div>

      <div className="mt-14">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          Popular pages
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {popularDocs.map((doc) => (
            <Link
              key={doc.href}
              href={doc.href}
              className="card group flex flex-col gap-2 p-5 transition-colors hover:border-blue/40"
            >
              <span className="flex items-center justify-between text-sm font-medium text-foreground">
                {doc.title}
                <ArrowRight
                  size={14}
                  className="text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-blue-soft"
                />
              </span>
              <span className="text-sm leading-relaxed text-muted">{doc.description}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-14">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-muted">
          All pages
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DOCS_NAV.map((doc) => (
            <Link
              key={doc.href}
              href={doc.href}
              className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm transition-colors hover:border-blue/40"
            >
              <span className="font-medium text-foreground">{doc.title}</span>
              <ArrowRight size={14} className="text-muted" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
