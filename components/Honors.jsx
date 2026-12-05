import Section from "@/components/Section";

export default function Honors({ site }) {
  if (!site.honors?.length) return null;
  return (
    <Section id="honors" title={site.ui.sections.honors}>
      <ul className="divide-y divide-line/70">
        {site.honors.map((h) => (
          <li key={h.title} className="grid grid-cols-[5.25rem_1fr] gap-4 py-3.5 first:pt-0 last:pb-0">
            <span className="font-mono text-xs leading-6 whitespace-nowrap text-muted">
              {h.year}
            </span>
            <div>
              <p className="text-[15px] text-foreground">{h.title}</p>
              {h.detail ? <p className="mt-0.5 text-[13.5px] text-muted">{h.detail}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
