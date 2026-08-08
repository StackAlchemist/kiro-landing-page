import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kiro — Stop setting up. Start building.",
  description:
    "Kiro is an intelligent CLI scaffolding tool that generates production-ready backend projects in seconds.",
  openGraph: {
    title: "Kiro — Stop setting up. Start building.",
    description:
      "Kiro is an intelligent CLI scaffolding tool that generates production-ready backend projects in seconds.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans">{children}</body>
    </html>
  );
}
