import EntryLinks from "@/components/EntryLinks";
import FigureGallery from "@/components/FigureGallery";
import Section from "@/components/Section";

export default function EntriesSection({ id, title, items, site }) {
  if (!items?.length) return null;
  return (
    <Section id={id} title={title}>
      <ul className="entries">
        {items.map((item) => (
          <li key={item.title} id={item.id} data-reveal="">
            <div className="entry-heading">
              <h3 className="font-serif">{item.title}</h3>
              {item.period && <span className="date font-mono">{item.period}</span>}
            </div>
            {item.meta && <p className="entry-meta">
              {item.projectRole && <><strong>{item.projectRole}</strong>{" · "}</>}
              {item.meta}
            </p>}
            <p className="entry-desc">{item.desc}</p>
            <EntryLinks item={item} label={site.ui.code} />
            {item.figures?.length > 0 && (
              <FigureGallery figures={item.figures} cols={item.figureCols || 1}
                pixelated={Boolean(item.pixelated)} zoomHint={site.ui.clickToZoom} closeLabel={site.ui.close} />
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
