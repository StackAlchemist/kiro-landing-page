"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github } from "lucide-react";
import { DOCS_NAV } from "@/lib/docs-nav";
import { cn } from "@/lib/utils";

export default function DocsSidebar() {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className="flex h-full flex-col justify-between">
      <ul className="flex flex-col gap-1">
        {DOCS_NAV.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                  active
                    ? "bg-surface-2 font-medium text-foreground"
                    : "text-muted hover:bg-surface hover:text-foreground"
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>

      <a
        href="https://github.com/StackAlchemist/kiro"
        target="_blank"
        rel="noreferrer"
        className="mt-6 flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted transition-colors hover:border-blue/40 hover:text-foreground"
      >
        <Github size={15} />
        GitHub
      </a>
    </nav>
  );
}
