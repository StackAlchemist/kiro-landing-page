export interface DocsNavItem {
  title: string;
  href: string;
  description: string;
}

export const DOCS_NAV: DocsNavItem[] = [
  {
    title: "Getting Started",
    href: "/docs/getting-started",
    description: "What Kiro is, why it exists, and how to create your first project.",
  },
  {
    title: "Installation",
    href: "/docs/installation",
    description: "Install the Kiro CLI and verify it's working.",
  },
  {
    title: "Commands",
    href: "/docs/commands",
    description: "Every command the CLI supports, with examples.",
  },
  {
    title: "Runtimes",
    href: "/docs/runtimes",
    description: "Node.js, Python, and Go — how Kiro adapts to each.",
  },
  {
    title: "Frameworks",
    href: "/docs/frameworks",
    description: "Express, Fastify, NestJS, FastAPI, Flask, and Gin.",
  },
  {
    title: "Databases",
    href: "/docs/databases",
    description: "PostgreSQL, MySQL, SQLite, MongoDB, or none at all.",
  },
  {
    title: "ORMs",
    href: "/docs/orms",
    description: "Prisma, Drizzle, SQLAlchemy, MongoEngine, Peewee, and GORM.",
  },
  {
    title: "Configuration",
    href: "/docs/configuration",
    description: "The kiro.config file and environment variables.",
  },
  {
    title: "FAQ",
    href: "/docs/faq",
    description: "Answers to common questions about Kiro.",
  },
];

export function getDocBySlug(slug: string) {
  return DOCS_NAV.find((item) => item.href === `/docs/${slug}`);
}

export function getAdjacentDocs(currentHref: string) {
  const index = DOCS_NAV.findIndex((item) => item.href === currentHref);
  return {
    prev: index > 0 ? DOCS_NAV[index - 1] : null,
    next: index >= 0 && index < DOCS_NAV.length - 1 ? DOCS_NAV[index + 1] : null,
  };
}
