export default function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="border-b border-line pb-3 font-serif text-[22px] tracking-tight text-foreground">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
