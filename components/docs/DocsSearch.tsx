"use client";

import { Search, ArrowRight, X } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { DOCS } from "@/lib/docs";

export default function DocsSearch({
  full = false,
}: {
  full?: boolean;
}) {
  const [isMac, setIsMac] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setIsMac(
      /Mac|iPhone|iPad|iPod/.test(
        navigator.platform ?? navigator.userAgent
      )
    );
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        (e.metaKey || e.ctrlKey) &&
        e.key.toLowerCase() === "k"
      ) {
        e.preventDefault();
        setOpen(true);
      }

      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handler);

    return () =>
      window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    } else if (!open) {
      setQuery("");
    }
  }, [open]);

  const results = DOCS.filter((doc) => {
    const search = query.toLowerCase();

    if (!search) return true;

    return (
      doc.title.toLowerCase().includes(search) ||
      doc.description.toLowerCase().includes(search) ||
      doc.keywords.some((keyword) =>
        keyword.toLowerCase().includes(search)
      )
    );
  });

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search documentation"
        className={
          full
            ? "flex w-full items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3.5 text-left text-muted transition-colors hover:border-blue/40"
            : "flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-left text-sm text-muted transition-colors hover:border-blue/40"
        }
      >
        <Search size={full ? 18 : 15} />

        <span className="flex-1 text-sm">
          Search documentation...
        </span>

        <kbd className="rounded border border-border px-2 py-0.5 text-xs">
          {isMac ? "⌘" : "Ctrl"} K
        </kbd>
      </button>


      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-24"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-xl border border-border bg-background shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center gap-3 border-b border-border px-4 py-3">
              <Search size={18} />

              <input
                autoFocus
                value={query}
                onChange={(e) =>
                  setQuery(e.target.value)
                }
                placeholder="Search documentation..."
                className="flex-1 bg-transparent outline-none"
              />

              <button
                onClick={() => setOpen(false)}
              >
                <X size={18}/>
              </button>
            </div>


            <div className="max-h-96 overflow-y-auto p-2">

              {results.length === 0 && (
                <p className="p-4 text-sm text-muted">
                  No results found.
                </p>
              )}


              {results.map((doc) => (
                <Link
                  key={doc.href}
                  href={doc.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-lg p-3 hover:bg-surface"
                >
                  <div>
                    <p className="font-medium">
                      {doc.title}
                    </p>

                    <p className="text-sm text-muted">
                      {doc.description}
                    </p>
                  </div>

                  <ArrowRight
                    size={15}
                    className="opacity-0 transition group-hover:opacity-100"
                  />
                </Link>
              ))}

            </div>

          </div>
        </div>
      )}
    </>
  );
}