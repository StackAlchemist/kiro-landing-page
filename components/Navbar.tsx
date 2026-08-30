"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Terminal as TerminalIcon, Github } from "lucide-react";

const LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Tech", href: "#tech" },
  { label: "Docs", href: "/docs" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Detect docs page, including /docs and subroutes
  const isDocsPage = pathname.startsWith("/docs");

  // Links to show in the navbar depending on page
  const navLinks = isDocsPage
    ? [
        { label: "Docs", href: "/docs" },
        { label: "Back to Home", href: "/" },
      ]
    : LINKS;

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="section flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-blue to-purple text-background">
            <TerminalIcon size={15} strokeWidth={2.5} />
          </span>
          Kiro
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/" ? pathname === link.href : pathname.startsWith(link.href);

            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors hover:text-foreground ${
                  isActive ? "text-foreground font-semibold" : "text-muted"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        {!isDocsPage && (
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/StackAlchemist/kiro"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground sm:flex"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="#get-started"
              className="rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              Get Started
            </a>
          </div>
        )}
      </nav>
    </motion.header>
  );
}