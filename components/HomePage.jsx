import About from "@/components/About";
import EntriesSection from "@/components/EntriesSection";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Honors from "@/components/Honors";
import HtmlLang from "@/components/HtmlLang";
import Nav from "@/components/Nav";
import News from "@/components/News";
import Publications from "@/components/Publications";
import Sidebar from "@/components/Sidebar";
import Writing from "@/components/Writing";
import { getCvHref } from "@/lib/cv";
import { getAllPosts } from "@/lib/posts";

function buildPersonJsonLd(site) {
  const isZh = site.lang === "zh-CN";
  const alternateNames = [
    site.nameAlt,
    "Jiangyu Su",
    "Su Jiangyu",
    "sujiangyu",
    "jiangyusu",
  ].filter((v, i, arr) => v && v !== site.name && arr.indexOf(v) === i);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: alternateNames.length ? alternateNames : undefined,
    url: isZh ? "https://sjy0630.github.io/zh/" : "https://sjy0630.github.io/",
    image: "https://sjy0630.github.io/images/portrait.webp",
    jobTitle: site.role,
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Fudan University",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Fudan University",
    },
    email: site.socials?.email ? `mailto:${site.socials.email}` : undefined,
    sameAs: [site.socials?.github, site.socials?.orcid, site.socials?.openreview].filter(Boolean),
    knowsAbout: site.interests || undefined,
  };
}

export default function HomePage({ site }) {
  const hasPosts = getAllPosts().length > 0;
  const cv = getCvHref();
  const jsonLd = buildPersonJsonLd(site);

  return (
    <div id="top" lang={site.lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HtmlLang lang={site.lang} />
      <Nav site={site} hasPosts={hasPosts} />

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="py-10 sm:py-16 md:grid md:grid-cols-[220px_1fr] md:gap-14 lg:grid-cols-[235px_1fr] lg:gap-20">
          <Sidebar site={site} cv={cv} />

          <main className="rise min-w-0 space-y-14 sm:space-y-16" style={{ animationDelay: "60ms" }}>
            <About site={site} />
            <News site={site} />
            <Experience site={site} />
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
            <Publications site={site} />
            <Honors site={site} />
            <Writing site={site} />
          </main>
        </div>

        <Footer site={site} />
      </div>
    </div>
  );
}
