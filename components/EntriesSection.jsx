import FigureGallery from "@/components/FigureGallery";
import Section from "@/components/Section";

export default function EntriesSection({ id, title, items, site }) {
  if (!items?.length) return null;
  return (
    <Section id={id} title={title}>
      <ul className="space-y-9">
        {items.map((item) => (
          <li key={item.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-serif text-[18.5px] leading-snug text-foreground">
                {item.title}
              </h3>
              {item.period ? (
                <span className="shrink-0 font-mono text-xs text-muted">{item.period}</span>
              ) : null}
            </div>

            {item.meta || item.link ? (
              <p className="mt-1 text-[13.5px] text-muted">
                {item.meta}
                {item.meta && item.link ? " · " : null}
                {item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    {site.ui.code} ↗
                  </a>
                ) : null}
              </p>
            ) : null}

            <p className="mt-2.5 text-[15px] leading-[1.8] text-foreground/88">
              {item.desc}
            </p>

            {item.figures?.length ? (
              <FigureGallery
                figures={item.figures}
                cols={item.figureCols || 1}
                pixelated={Boolean(item.pixelated)}
                zoomHint={site.ui.clickToZoom}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
