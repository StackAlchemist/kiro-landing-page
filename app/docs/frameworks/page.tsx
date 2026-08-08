import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import DocsCard from "@/components/docs/DocsCard";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = {
  title: "Frameworks — Kiro Docs",
};

const FRAMEWORKS = [
  {
    title: "Express",
    badges: ["Node.js", "JavaScript", "TypeScript"],
    description:
      "A fast, minimalist web framework for Node.js. Great for REST APIs, backend services, and applications built with either JavaScript or TypeScript.",
  },
  {
    title: "Fastify",
    badges: ["Node.js", "JavaScript", "TypeScript"],
    description:
      "A high-performance web framework with built-in schema validation and excellent TypeScript support. Ideal for fast, scalable APIs.",
  },
  {
    title: "NestJS",
    badges: ["Node.js", "TypeScript", "JavaScript"],
    description:
      "A progressive framework built with TypeScript first while fully supporting JavaScript. Best suited for large, maintainable applications.",
  },
  {
    title: "FastAPI",
    badges: ["Python"],
    description:
      "A modern Python framework designed for building fast APIs with async support, automatic validation, and OpenAPI documentation.",
  },
  {
    title: "Flask",
    badges: ["Python"],
    description:
      "A lightweight and flexible Python framework that gives developers full control over application architecture.",
  },
  {
    title: "Gin",
    badges: ["Go"],
    description:
      "A lightweight, high-performance HTTP framework for building APIs and web services in Go.",
  },
];

export default function FrameworksPage() {
  return (
    <div className="space-y-8">
      <Breadcrumb title="Frameworks" />

      <DocsPageHeader
        title="Frameworks"
        description="Choose from modern backend frameworks supported by Kiro."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FRAMEWORKS.map((fw) => (
          <DocsCard
            key={fw.title}
            title={fw.title}
            badges={fw.badges}
          >
            {fw.description}
          </DocsCard>
        ))}
      </div>

      <DocsPagination currentHref="/docs/frameworks" />
    </div>
  );
}