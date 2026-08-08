import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsHeading from "@/components/docs/DocsHeading";
import DocsCodeBlock from "@/components/docs/DocsCodeBlock";
import DocsTable from "@/components/docs/DocsTable";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "Commands — Kiro Docs",
};

export default function CommandsPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="Commands" />

      <DocsPageHeader
        title="Commands"
        description="The commands currently available in Kiro."
      />

      <DocsTable
        headers={["Command", "Description"]}
        rows={[
          [
            <code key="1">kiro</code>,
            "Starts the interactive project creation wizard.",
          ],
        ]}
      />

      <DocsHeading>kiro</DocsHeading>

      <p className="leading-relaxed text-muted">
        Running the <code>kiro</code> command launches the interactive
        setup process, where you'll choose your runtime, language,
        framework, database, ORM, and project name.
      </p>

      <DocsCodeBlock
        language="bash"
        code={`kiro`}
      />

      <DocsHeading>Interactive Flow</DocsHeading>

      <DocsCodeBlock
        language="text"
        code={`⚡ Welcome to Kiro

✔ Runtime
✔ Language
✔ Framework
✔ Project Name
✔ Database
✔ ORM

✨ Project created successfully!`}
      />

      <DocsCallout type="info" title="More commands are coming">
        Future releases of Kiro will introduce additional commands such as
        project generators, configuration options, and utility commands.
      </DocsCallout>

      <DocsPagination currentHref="/docs/commands" />
    </div>
  );
}