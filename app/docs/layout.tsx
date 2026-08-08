import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DocsSidebar from "@/components/docs/DocsSidebar";
import MobileDocsNav from "@/components/docs/MobileDocsNav";
import DocsSearch from "@/components/docs/DocsSearch";

export default function DocsRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="section grid grid-cols-1 gap-10 py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 lg:py-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex max-h-[calc(100vh-7rem)] flex-col gap-6 overflow-y-auto pb-10 pr-2">
            <DocsSearch />
            <DocsSidebar />
          </div>
        </aside>

        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4 lg:hidden">
            <MobileDocsNav />
            <div className="flex-1">
              <DocsSearch />
            </div>
          </div>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
      <Footer />
    </>
  );
}
