import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsHeading from "@/components/docs/DocsHeading";
import DocsCodeBlock from "@/components/docs/DocsCodeBlock";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "Installation — Kiro Docs",
};

export default function InstallationPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="Installation" />

      <DocsPageHeader
        title="Installation"
        description="Install Kiro and generate your first backend project in minutes."
      />

      <DocsHeading>Requirements</DocsHeading>

      <p className="leading-relaxed text-muted">
        Kiro is a Python-based CLI and requires <strong>Python 3.9+</strong>.
        Once installed, it can scaffold projects for Node.js, Python, and Go.
      </p>

      <DocsHeading>Install Kiro</DocsHeading>

      <p className="leading-relaxed text-muted">
        Install the latest version from PyPI using pip.
      </p>

      <DocsCodeBlock
        language="bash"
        code={`pip install kiro-cli`}
      />

      <DocsCallout type="info" title="Installation">
        Once installation completes, the <code>kiro</code> command will be
        available from your terminal.
      </DocsCallout>

      <DocsHeading>Create Your First Project</DocsHeading>

      <p className="leading-relaxed text-muted">
        Launch the interactive project generator by running:
      </p>

      <DocsCodeBlock
        language="bash"
        code={`kiro`}
      />

      <p className="leading-relaxed text-muted">
        Kiro will guide you through selecting your runtime, language,
        framework, database, ORM, and project name before generating your
        project automatically.
      </p>

      <DocsPagination currentHref="/docs/installation" />
    </div>
  );
}