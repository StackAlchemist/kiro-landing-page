import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function Breadcrumb({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-sm text-muted">
      <Link href="/docs" className="transition-colors hover:text-foreground">
        Docs
      </Link>
      <ChevronRight size={13} />
      <span className="text-foreground">{title}</span>
    </nav>
  );
}
