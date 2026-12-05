import Section from "@/components/Section";

export default function Experience({ site }) {
  if (!site.experience?.length) return null;
  return (
    <Section id="experience" title={site.ui.sections.experience}>
      <ul className="divide-y divide-line/70">
        {site.experience.map((item) => (
          <li key={`${item.org}-${item.period}`} className="py-4 first:pt-0 last:pb-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-[18px] text-foreground">{item.org}</h3>
              {item.period ? (
                <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
              ) : null}
            </div>
            {item.role ? (
              <p className="mt-1 text-[14.5px] text-foreground/85">{item.role}</p>
            ) : null}
            {item.detail ? (
              <p className="mt-1 text-[13.5px] text-muted">{item.detail}</p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
