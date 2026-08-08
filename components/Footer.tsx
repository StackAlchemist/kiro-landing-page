import { Terminal as TerminalIcon, Github, BookOpen, Scale } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="section flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-blue to-purple text-background">
            <TerminalIcon size={12} strokeWidth={2.5} />
          </span>
          <span className="text-foreground">Kiro</span>
          {/* <span className="hidden sm:inline">— MIT Licensed</span> */}
        </div>

        <div className="flex items-center gap-6 text-sm text-muted">
          <a
            href="https://github.com/StackAlchemist/kiro"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <Github size={15} /> GitHub
          </a>
          <a
            href="/docs"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <BookOpen size={15} /> Documentation
          </a>
          <a
            href="#open-source"
            className="flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            {/* <Scale size={15} /> MIT License */}
          </a>
        </div>

        <p className="text-sm text-muted">
          Built by{" "}
          <span className="text-foreground">Jimoh Olamide Prince</span>
        </p>
      </div>
    </footer>
  );
}
