export default function CaseClose({ note }: { note: string }) {
  return (
    <section className="border-b border-[color:var(--hairline-light)]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 lg:px-8 lg:py-12">
        <p className="label">For a creative team ///</p>
        <p className="mt-4 max-w-[54ch] text-[1.08rem] leading-relaxed text-[color:var(--text-muted)]">{note}</p>
      </div>
    </section>
  );
}
