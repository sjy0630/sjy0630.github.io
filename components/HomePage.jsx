import About from "@/components/About";
import EntriesSection from "@/components/EntriesSection";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Honors from "@/components/Honors";
import HtmlLang from "@/components/HtmlLang";
import Nav from "@/components/Nav";
import News from "@/components/News";
import ReadingMotion from "@/components/ReadingMotion";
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
    <div id="top" lang={site.lang} className="homepage">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <HtmlLang lang={site.lang} />
      <Nav name={site.name} ui={site.ui} hasPosts={hasPosts} hasPublications={Boolean(site.publications?.length)} />
      <ReadingMotion />

      <div className="page-shell">
        <div className="profile-layout">
          <Sidebar site={site} cv={cv} />

          <main className="reading-column">
            <About site={site} />
            <News site={site} />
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
            <Experience site={site} />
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
