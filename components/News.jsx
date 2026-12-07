import Section from "@/components/Section";

export default function News({ site }) {
  if (!site.news?.length) return null;
  return (
    <Section id="news" title={site.ui.sections.news}>
      <ul className="space-y-2.5 text-[14.5px] leading-relaxed">
        {site.news.map((item, i) => (
          <li key={`${item.date}-${i}`} className="grid grid-cols-[5.75rem_1fr] gap-4">
            <span className="font-mono text-xs leading-6 whitespace-nowrap text-muted">
              {item.date}
            </span>
            <p className="text-foreground/90">
              {item.text}
              {item.link ? (
                <>
                  {" "}
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link text-[13.5px]"
                  >
                    {item.linkLabel || site.ui.code} ↗
                  </a>
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
