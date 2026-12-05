import HomePage from "@/components/HomePage";
import { siteZh } from "@/content/site.zh";

export async function generateMetadata(_props, parent) {
  const resolvedParent = await parent;
  const ogImages = resolvedParent.openGraph?.images || [];
  const twitterImages = resolvedParent.twitter?.images || [];

  return {
    title: siteZh.title,
    description: siteZh.description,
    alternates: { canonical: "/zh/", languages: { en: "/" } },
    openGraph: {
      type: "website",
      siteName: siteZh.name,
      title: siteZh.title,
      description: siteZh.description,
      url: "/zh/",
      locale: "zh_CN",
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: siteZh.title,
      description: siteZh.description,
      images: twitterImages,
    },
  };
}

export default function HomeZh() {
  return <HomePage site={siteZh} />;
}
