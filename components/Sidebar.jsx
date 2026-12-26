import Image from "next/image";

function LocationIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <path d="M8 14s4.5-4.2 4.5-7.7a4.5 4.5 0 10-9 0C3.5 9.8 8 14 8 14z" strokeLinejoin="round" />
      <circle cx="8" cy="6.3" r="1.5" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.25" />
      <path d="M2.25 4l5.75 4.6L13.75 4" strokeLinejoin="round" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function OrcidIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <path fillRule="evenodd" d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0ZM4.5 3.1a.82.82 0 1 0 0 1.64.82.82 0 0 0 0-1.64ZM3.9 5.6h1.2v6.3H3.9ZM6.7 4.2h2.7a3.85 3.85 0 0 1 0 7.7H6.7Zm1.2 1.1v5.5h1.45a2.75 2.75 0 0 0 0-5.5Z" />
    </svg>
  );
}

function OpenReviewIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <path d="M3.25 2h9.5A1.75 1.75 0 0 1 14.5 3.75v6a1.75 1.75 0 0 1-1.75 1.75h-5.5L3.5 14v-2.5h-.25A1.75 1.75 0 0 1 1.5 9.75v-6A1.75 1.75 0 0 1 3.25 2Z" />
      <path d="m5.5 6.8 1.7 1.7 3.4-3.4" strokeLinecap="round" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.35" aria-hidden="true" className="mt-[3px] shrink-0 text-muted">
      <path d="M4 1.75h5.25L12.5 5v9.25H4z" strokeLinejoin="round" />
      <path d="M9.25 1.75V5h3.25M6.25 8.25h4M6.25 10.75h4" strokeLinecap="round" />
    </svg>
  );
}

export default function Sidebar({ site, cv }) {
  const s = site.socials || {};
  const links = [
    { href: s.github, label: s.githubLabel || "GitHub", Icon: GitHubIcon },
    { href: s.orcid, label: "ORCID", Icon: OrcidIcon },
    { href: s.openreview, label: "OpenReview", Icon: OpenReviewIcon },
    { href: cv, label: site.ui.cv, Icon: DocIcon },
  ];
  return (
    <aside className="rise mb-10 border-b border-line pb-8 md:sticky md:top-24 md:mb-0 md:self-start md:border-b-0 md:pb-0">
      <div className="flex items-center gap-4 sm:gap-5 md:block">
        <Image
          src="/images/portrait.webp"
          alt={site.lang === "zh-CN" ? `${site.name}在维多利亚港` : `${site.name} at Victoria Harbour`}
          width={540}
          height={720}
          loading="eager"
          className="h-auto w-24 shrink-0 rounded-lg border border-line sm:w-28 md:mb-5 md:w-44"
        />
        <div className="min-w-0">
          <h1 className="font-serif text-[28px] leading-tight tracking-tight text-foreground sm:text-[32px] md:text-[34px]">
            {site.name}
          </h1>
          {site.nameAlt ? (
            <p lang={site.nameAltLang} className="mt-1 font-sans text-sm font-light text-muted sm:mt-1.5 sm:text-base">
              {site.nameAlt}
            </p>
          ) : null}

          <div className="mt-2.5 space-y-0.5 text-[13.5px] leading-relaxed md:mt-5 md:space-y-1 md:text-[14px]">
            <p className="text-foreground/90">{site.role}</p>
            <p className="text-muted">{site.affiliation}</p>
          </div>
        </div>
      </div>

      <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-[13.5px] leading-snug text-foreground/85 md:mt-6 md:space-y-3 md:pt-6">
        {site.location ? (
          <li className="flex items-start gap-2.5 text-muted">
            <LocationIcon />
            <span>{site.location}</span>
          </li>
        ) : null}
        {s.email ? (
          <li className="flex items-start gap-2.5">
            <MailIcon />
            <a href={`mailto:${s.email}`} className="break-all transition-colors hover:text-accent">
              {s.email}
            </a>
          </li>
        ) : null}
        {links.filter(({ href }) => href).map(({ href, label, Icon }) => (
          <li key={href} className="flex items-start gap-2.5">
            <Icon />
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
