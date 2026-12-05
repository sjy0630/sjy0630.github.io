const sections = [
  { id: "about", key: "about", desktopOnly: true },
  { id: "experience", key: "experience", mid: true },
  { id: "research", key: "research" },
  { id: "projects", key: "projects" },
  { id: "publications", key: "publications", desktopOnly: true },
  { id: "honors", key: "honors", narrow: true },
  { id: "writing", key: "notes", desktopOnly: true, needsPosts: true },
];

export default function Nav({ site, hasPosts }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line/75 bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm sm:px-10">
        <a href={site.ui.homeHref} className="mr-3 font-serif text-lg whitespace-nowrap text-foreground">
          {site.name}
        </a>
        <nav>
          <ul className="flex items-center gap-3 text-muted sm:gap-5">
            {sections.filter((l) => hasPosts || !l.needsPosts).map((l) => (
              <li
                key={l.id}
                className={
                  l.desktopOnly
                    ? "hidden md:block"
                    : l.mid
                      ? "hidden sm:block"
                      : l.narrow
                        ? "hidden min-[400px]:block"
                        : ""
                }
              >
                <a href={`#${l.id}`} className="transition-colors hover:text-foreground">
                  {site.ui.sections[l.key]}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.ui.switchHref}
                lang={site.ui.switchLang}
                className="rounded border border-line bg-surface px-2 py-0.5 text-xs whitespace-nowrap transition-colors hover:border-accent/50 hover:text-foreground"
              >
                {site.ui.switchLabel}
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
