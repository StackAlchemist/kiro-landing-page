import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsCard from "@/components/docs/DocsCard";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "ORMs — Kiro Docs",
};

const ORMS = [
  {
    title: "Prisma",
    badges: ["Node.js", "TypeScript", "PostgreSQL", "MySQL", "SQLite"],
    description:
      "A next-generation ORM with type-safe queries, migrations, and an excellent developer experience. Ideal for modern TypeScript backends.",
  },
  {
    title: "Drizzle",
    badges: ["Node.js", "TypeScript", "PostgreSQL", "MySQL", "SQLite"],
    description:
      "A lightweight, SQL-first ORM that keeps you close to raw SQL while providing strong TypeScript support.",
  },
  {
    title: "SQLAlchemy",
    badges: ["Python", "PostgreSQL", "MySQL", "SQLite"],
    description:
      "The most mature ORM in the Python ecosystem, offering both a powerful ORM and a lower-level SQL expression language.",
  },
  {
    title: "MongoEngine",
    badges: ["Python", "MongoDB"],
    description:
      "A document object mapper (ODM) for MongoDB that provides schema validation and an intuitive Python API.",
  },
  {
    title: "Peewee",
    badges: ["Python", "PostgreSQL", "MySQL", "SQLite"],
    description:
      "A small, expressive ORM designed for lightweight applications while still supporting major relational databases.",
  },
  {
    title: "GORM",
    badges: ["Go", "PostgreSQL", "MySQL", "SQLite"],
    description:
      "The most popular ORM for Go, featuring migrations, associations, hooks, and a clean developer experience.",
  },
];

export default function OrmsPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="ORMs" />

      <DocsPageHeader
        title="ORMs"
        description="Choose an ORM or ODM to simplify database interactions in your Kiro project."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {ORMS.map((orm) => (
          <DocsCard
            key={orm.title}
            title={orm.title}
            badges={orm.badges}
          >
            {orm.description}
          </DocsCard>
        ))}
      </div>

      <DocsPagination currentHref="/docs/orms" />
    </div>
  );
}