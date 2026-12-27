import Interests from "@/components/Interests";

export default function About({ site }) {
  const [opening, name, punctuation] = site.greeting;
  const [intro, focus, detail] = site.about;
  return (
    <section id="about" aria-label={site.ui.sections.about} className="introduction">
      <h2 className="font-serif">
        {opening}
        <em>
          {name}
          <svg aria-hidden="true" viewBox="0 0 152 12" preserveAspectRatio="none">
            <path pathLength="1" d="M2 9 Q64 -2 150 6" fill="none" stroke="currentColor"
              strokeWidth="2.1" strokeLinecap="round" />
          </svg>
        </em>{punctuation}
      </h2>
      <p className="intro-focus">{intro}<strong>{Array.isArray(focus)
        ? focus.map((phrase) => <span key={phrase} className="focus-phrase">{phrase}</span>)
        : focus}</strong></p>
      <p>{detail}</p>
      <Interests parts={site.personal} />
    </section>
  );
}
