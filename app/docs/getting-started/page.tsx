import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsHeading from "@/components/docs/DocsHeading";
import DocsCodeBlock from "@/components/docs/DocsCodeBlock";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "Getting Started — Kiro Docs",
};

export default function GettingStartedPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="Getting Started" />

      <DocsPageHeader
        title="Getting Started"
        description="Everything you need to generate your first backend project with Kiro."
      />

      <DocsHeading>What is Kiro?</DocsHeading>

      <p className="leading-relaxed text-muted">
        Kiro is an intelligent CLI scaffolding tool that helps developers
        bootstrap backend applications in minutes. Instead of manually
        creating folders, configuring environments, and installing
        dependencies, Kiro generates a ready-to-code project based on your
        preferred stack.
      </p>

      <DocsHeading>Why Kiro?</DocsHeading>

      <p className="leading-relaxed text-muted">
        Every backend project starts with the same repetitive setup.
        Choosing a framework, configuring a database, creating environment
        files, and installing packages all take time before any real
        development begins. Kiro automates those steps so you can focus on
        building your application from the start.
      </p>

      <DocsHeading>Install Kiro</DocsHeading>

      <p className="leading-relaxed text-muted">
        Install Kiro from PyPI using pip.
      </p>

      <DocsCodeBlock
        language="bash"
        code={`pip install kiro-cli`}
      />

      <p className="leading-relaxed text-muted">
        Need more details? Visit the{" "}
        <a
          href="/docs/installation"
          className="text-foreground underline underline-offset-2"
        >
          Installation
        </a>{" "}
        guide.
      </p>

      <DocsHeading>Create Your First Project</DocsHeading>

      <p className="leading-relaxed text-muted">
        Launch the interactive setup by running:
      </p>

      <DocsCodeBlock
        language="bash"
        code={`kiro`}
      />

      <p className="leading-relaxed text-muted">
        Kiro will guide you through a series of prompts to configure your
        project.
      </p>

      <DocsHeading as="h3">Choose a Runtime</DocsHeading>

      <p className="leading-relaxed text-muted">
        Select the runtime you want to build with:
        <strong> Node.js</strong>, <strong>Python</strong>, or{" "}
        <strong>Go</strong>.
      </p>

      <DocsHeading as="h3">Choose a Language</DocsHeading>

      <p className="leading-relaxed text-muted">
        If you select Node.js, you'll also choose between{" "}
        <strong>JavaScript</strong> and{" "}
        <strong>TypeScript</strong>.
      </p>

      <DocsHeading as="h3">Choose a Framework</DocsHeading>

      <p className="leading-relaxed text-muted">
        Kiro displays frameworks compatible with your selected runtime,
        including Express, Fastify, NestJS, FastAPI, Flask, and Gin.
      </p>

      <DocsHeading as="h3">Choose a Database</DocsHeading>

      <p className="leading-relaxed text-muted">
        Select PostgreSQL, MySQL, SQLite, MongoDB, or continue without a
        database if your project doesn't require one.
      </p>

      <DocsHeading as="h3">Choose an ORM</DocsHeading>

      <p className="leading-relaxed text-muted">
        Depending on your runtime and database, Kiro presents compatible
        ORMs such as Prisma, Drizzle, SQLAlchemy, MongoEngine, Peewee, or
        GORM.
      </p>

      <DocsCallout type="info" title="Automatic Setup">
        Kiro generates your project structure, configuration files,
        environment variables, and installs the required dependencies for
        your selected stack.
      </DocsCallout>

      <DocsHeading>Next Steps</DocsHeading>

      <p className="leading-relaxed text-muted">
        Continue with the{" "}
        <a
          href="/docs/configuration"
          className="text-foreground underline underline-offset-2"
        >
          Configuration
        </a>{" "}
        guide to learn about the generated files, or explore the{" "}
        <a
          href="/docs/frameworks"
          className="text-foreground underline underline-offset-2"
        >
          Frameworks
        </a>{" "}
        and{" "}
        <a
          href="/docs/orms"
          className="text-foreground underline underline-offset-2"
        >
          ORMs
        </a>{" "}
        pages to understand your available options.
      </p>

      <DocsPagination currentHref="/docs/getting-started" />
    </div>
  );
}