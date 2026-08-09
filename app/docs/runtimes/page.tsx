import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsHeading from "@/components/docs/DocsHeading";
import DocsCard from "@/components/docs/DocsCard";
import DocsCallout from "@/components/docs/DocsCallout";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = { title: "Runtimes — Kiro Docs" };

export default function RuntimesPage() {
  return (
    <div>
      <Breadcrumb title="Runtimes" />
      <DocsPageHeader
        title="Runtimes"
        description="The runtime you pick determines which frameworks and ORMs Kiro offers next."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <DocsCard title="Node.js" badges={["TypeScript"]}>
          The default choice for JavaScript and TypeScript teams. Pairs with
          Express, Fastify, or NestJS.
        </DocsCard>
        <DocsCard title="Python" badges={["3.9+"]}>
          Ideal for data-heavy or ML-adjacent APIs. Pairs with FastAPI or
          Flask.
        </DocsCard>
        <DocsCard title="Go" badges={["1.21+"]}>
          For teams that want a compiled, low-overhead service. Pairs with
          Gin.
        </DocsCard>
      </div>

      <DocsHeading>How runtime selection works</DocsHeading>
      <p className="leading-relaxed text-muted">
        During <code>kiro</code>, the runtime prompt runs first.
        Every later prompt — framework, database, ORM — is filtered to only
        show combinations that are known to work together.
      </p>

      <DocsCallout type="info" title="Mixed-runtime teams">
        If your team ships services in more than one runtime, run{" "}
        <code>kiro </code> separately for each service. Kiro scaffolds
        one project per run.
      </DocsCallout>

      <DocsPagination currentHref="/docs/runtimes" />
    </div>
  );
}
