type DocsCardProps = {
  title: string;
  badges?: string[];
  children: React.ReactNode;
};

export default function DocsCard({
  title,
  badges = [],
  children,
}: DocsCardProps) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold">{title}</h3>

        {badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full border border-border px-2 py-1 text-xs text-muted"
          >
            {badge}
          </span>
        ))}
      </div>

      <p className="text-sm leading-6 text-muted">
        {children}
      </p>
    </div>
  );
}