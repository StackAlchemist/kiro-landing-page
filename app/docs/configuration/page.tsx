import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsHeading from "@/components/docs/DocsHeading";
import DocsCodeBlock from "@/components/docs/DocsCodeBlock";
import DocsTable from "@/components/docs/DocsTable";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "Configuration — Kiro Docs",
};

export default function ConfigurationPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="Configuration" />

      <DocsPageHeader
        title="Configuration"
        description="Kiro automatically configures your project based on the options you choose during setup."
      />

      <DocsHeading>Environment Variables</DocsHeading>

      <p className="leading-relaxed text-muted">
        If you select a database, Kiro automatically creates a{" "}
        <code>.env</code> file in your project root with the appropriate
        connection string template.
      </p>

      <DocsCodeBlock
        language="bash"
        code={`# PostgreSQL
DATABASE_URL=postgresql://username:password@localhost:5432/mydb

# MySQL
DATABASE_URL=mysql://root:password@localhost:3306/mydb

# SQLite
DATABASE_URL=file:./database.db

# MongoDB
DATABASE_URL=mongodb://localhost:27017/mydb`}
      />

      <DocsHeading>Generated Configuration</DocsHeading>

      <p className="leading-relaxed text-muted">
        Depending on your selections, Kiro also generates the appropriate
        configuration files required by your chosen runtime and language.
      </p>

      <DocsTable
        headers={["Stack", "Generated Files"]}
        rows={[
          [
            "Node.js (JavaScript)",
            "package.json, .gitignore",
          ],
          [
            "Node.js (TypeScript)",
            "package.json, tsconfig.json, .gitignore",
          ],
          [
            "Python",
            "requirements.txt, .gitignore",
          ],
          [
            "Go",
            "go.mod, .gitignore",
          ],
        ]}
      />

      <DocsCallout type="info" title="Good to know">
        Kiro only generates the configuration files required for the stack
        you choose. No unnecessary files or dependencies are added to your
        project.
      </DocsCallout>

      <DocsPagination currentHref="/docs/configuration" />
    </div>
  );
}