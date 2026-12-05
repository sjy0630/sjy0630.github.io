import Section from "@/components/Section";

export default function Publications({ site }) {
  const pubs = site.publications || [];
  return (
    <Section id="publications" title={site.ui.sections.publications}>
      {pubs.length === 0 ? (
        <p className="font-serif text-base italic text-muted">
          {site.ui.publicationsPlaceholder || "Coming soon."}
        </p>
      ) : (
        <ul className="space-y-5">
          {pubs.map((pub) => (
            <li key={pub.title}>
              <h3 className="font-serif text-[17.5px] leading-snug text-foreground">
                {pub.link ? (
                  <a href={pub.link} target="_blank" rel="noopener noreferrer" className="link">
                    {pub.title} ↗
                  </a>
                ) : (
                  pub.title
                )}
              </h3>
              {pub.authors ? <p className="mt-1 text-sm text-foreground/85">{pub.authors}</p> : null}
              {pub.venue ? <p className="mt-0.5 text-sm italic text-muted">{pub.venue}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
