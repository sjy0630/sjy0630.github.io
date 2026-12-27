import EntryLinks from "@/components/EntryLinks";
import Section from "@/components/Section";

function Updates({ items }) {
  return (
    <ul className="updates">
      {items.map((item) => (
        <li key={item.date + item.text}>
          <span className="date font-mono">{item.date}</span>
          <p>{item.text} <EntryLinks item={item} label={item.linkLabel} /></p>
        </li>
      ))}
    </ul>
  );
}

export default function News({ site }) {
  if (!site.news?.length) return null;
  return (
    <Section id="news" title={site.ui.sections.news}>
      <Updates items={site.news.slice(0, 3)} />
      {site.news.length > 3 && (
        <details className="earlier">
          <summary>
            <span>{site.ui.olderNews}</span><span>{site.ui.lessNews}</span>
            <svg aria-hidden="true" width="13" height="13" viewBox="0 0 16 16">
              <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </summary>
          <Updates items={site.news.slice(3)} />
        </details>
      )}
    </Section>
  );
}
