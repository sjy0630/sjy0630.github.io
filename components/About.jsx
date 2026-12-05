import Section from "@/components/Section";

export default function About({ site }) {
  return (
    <Section id="about" title={site.ui.sections.about}>
      <div className="space-y-4 text-[15.5px] leading-[1.82] text-foreground/90">
        {site.about.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      {site.interests?.length ? (
        <div className="mt-6 flex flex-wrap items-center gap-2 pt-1">
          <span className="mr-1.5 font-mono text-xs text-muted">
            {site.ui.interestsLabel}
          </span>
          {site.interests.map((item) => (
            <span
              key={item}
              className="rounded-md bg-accent/10 px-2.5 py-1 text-xs text-accent"
            >
              {item}
            </span>
          ))}
        </div>
      ) : null}
    </Section>
  );
}
