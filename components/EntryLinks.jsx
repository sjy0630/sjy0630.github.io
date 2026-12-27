export default function EntryLinks({ item, label }) {
  if (!item.link) return null;
  const links = [{ href: item.link, label }, item.extraLink].filter(Boolean);
  return links.map(({ href, label }) => {
    const local = href.startsWith("#");
    return (
      <a key={href} href={href} className="inline-link"
        {...(!local && { target: "_blank", rel: "noopener noreferrer" })}>
        {label} <span aria-hidden="true">{local ? "↓" : "↗"}</span>
      </a>
    );
  });
}
