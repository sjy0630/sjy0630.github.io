export default function Section({ id, title, children }) {
  return (
    <section id={id} aria-labelledby={`heading-${id}`} className="chapter">
      <h2 id={`heading-${id}`} className="chapter-title font-serif" data-reveal="">
        {title}
      </h2>
      {children}
    </section>
  );
}
