import About from "@/components/About";
import EntriesSection from "@/components/EntriesSection";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Honors from "@/components/Honors";
import HtmlLang from "@/components/HtmlLang";
import Nav from "@/components/Nav";
import Publications from "@/components/Publications";
import Sidebar from "@/components/Sidebar";
import Writing from "@/components/Writing";
import { getCvHref } from "@/lib/cv";
import { getAllPosts } from "@/lib/posts";

export default function HomePage({ site }) {
  const hasPosts = getAllPosts().length > 0;
  const cv = getCvHref();

  return (
    <div id="top" lang={site.lang}>
      <HtmlLang lang={site.lang} />
      <Nav site={site} hasPosts={hasPosts} />

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="py-12 sm:py-16 md:grid md:grid-cols-[220px_1fr] md:gap-14 lg:grid-cols-[235px_1fr] lg:gap-20">
          <Sidebar site={site} cv={cv} />

          <main className="rise min-w-0 space-y-14 sm:space-y-16" style={{ animationDelay: "60ms" }}>
            <About site={site} />
            <Experience site={site} />
            <Publications site={site} />
            <EntriesSection
              id="research"
              title={site.ui.sections.research}
              items={site.research}
              site={site}
            />
            <EntriesSection
              id="projects"
              title={site.ui.sections.projects}
              items={site.projects}
              site={site}
            />
            <Honors site={site} />
            <Writing site={site} />
          </main>
        </div>

        <Footer site={site} />
      </div>
    </div>
  );
}
