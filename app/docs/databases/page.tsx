import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsCard from "@/components/docs/DocsCard";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = { title: "Databases — Kiro Docs" };

const DATABASES = [
  {
    title: "PostgreSQL",
    description:
      "The recommended default for most projects. Full relational features, strong ecosystem support across every ORM.",
  },
  {
    title: "MySQL",
    description:
      "A widely deployed relational database. Good choice when your infrastructure or team already standardizes on it.",
  },
  {
    title: "SQLite",
    description:
      "A zero-config, file-based database. Best for prototypes, small tools, or local-first apps.",
  },
  {
    title: "MongoDB",
    description:
      "A document database for flexible, schema-light data. Pairs with Mongoose-style ORMs like MongoEngine.",
  },
  {
    title: "None",
    description:
      "Skip the database step entirely and add one later. Useful for stateless services or pure API gateways.",
  },
];

export default function DatabasesPage() {
  return (
    <div>
      <Breadcrumb title="Databases" />
      <DocsPageHeader
        title="Databases"
        description="Choose the database Kiro should configure — or skip this step if your project doesn't need one yet."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {DATABASES.map((db) => (
          <DocsCard key={db.title} title={db.title}>
            {db.description}
          </DocsCard>
        ))}
      </div>

      <DocsCallout type="info" title="Connection strings">
        Whichever database you choose, Kiro writes a ready-to-edit connection
        string to your generated <code>.env</code> file — you only need to
        fill in credentials.
      </DocsCallout>

      <DocsPagination currentHref="/docs/databases" />
    </div>
  );
}
