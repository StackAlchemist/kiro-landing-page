import { Hash } from "lucide-react";

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function DocsHeading({
  as: Tag = "h2",
  children,
}: {
  as?: "h2" | "h3";
  children: string;
}) {
  const id = slugify(children);
  const size = Tag === "h2" ? "text-2xl" : "text-lg";

  return (
    <Tag
      id={id}
      className={`group scroll-mt-24 ${size} mb-4 mt-10 flex items-center gap-2 font-semibold tracking-tight text-foreground first:mt-0`}
    >
      {children}
      <a
        href={`#${id}`}
        aria-label={`Link to ${children}`}
        className="opacity-0 transition-opacity group-hover:opacity-100"
      >
        <Hash size={Tag === "h2" ? 16 : 14} className="text-muted" />
      </a>
    </Tag>
  );
}
