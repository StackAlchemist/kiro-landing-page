import Breadcrumb from "@/components/docs/Breadcrumb";
import DocsPageHeader from "@/components/docs/DocsPageHeader";
import FaqAccordion from "@/components/docs/FaqAccordion";
import DocsPagination from "@/components/docs/DocsPagination";

export const metadata = { title: "FAQ — Kiro Docs" };

const FAQ_ITEMS = [
  {
    question: "Why Kiro?",
    answer:
      "Most backend projects start with the same repetitive setup — choosing a framework, wiring a database, writing config files. Kiro automates that so you can start on the actual problem within a minute of running one command.",
  },
  {
    question: "Does it support TypeScript?",
    answer:
      "Yes. TypeScript is the default for every Node.js project Kiro generates, with tsconfig.json and type-safe ORM clients configured out of the box.",
  },
  {
    question: "Can I use MongoDB?",
    answer:
      "Yes. MongoDB is one of the supported databases and pairs with MongoEngine when you're on the Python runtime.",
  },
  {
    question: "Can I contribute?",
    answer:
      "Kiro is open source and MIT licensed. Templates, runtimes, and framework integrations all live in the public GitHub repository — pull requests are welcome.",
  },
  {
    question: "Does Kiro lock me into its conventions?",
    answer:
      "No. Kiro only generates the initial project structure. Everything it creates — routes, config, folder layout — is a normal project you're free to restructure however you like afterward.",
  },
  {
    question: "What if I skip the database step?",
    answer:
      "Kiro generates a project with no database wiring at all. You can add one later by installing the ORM of your choice manually — Kiro's job is done once the project exists.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <Breadcrumb title="FAQ" />
      <DocsPageHeader
        title="Frequently Asked Questions"
        description="Answers to the questions we hear most often about Kiro."
      />

      <FaqAccordion items={FAQ_ITEMS} />

      <DocsPagination currentHref="/docs/faq" />
    </div>
  );
}
