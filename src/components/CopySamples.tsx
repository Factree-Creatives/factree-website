import samples from "@/data/copywriting.json";

/** Full articles from the old Squarespace copywriting page; each one opens in place. */
export default function CopySamples() {
  return (
    <section className="sec">
      <div className="secT">
        <h2>Copywriting</h2>
        <p>Articles and whitepapers. Open one to read it.</p>
      </div>
      {samples.map((s) => (
        <details key={s.title} className="copy">
          <summary>{s.title}</summary>
          <div className="copyBody">
            {s.body.map(([kind, text], i) =>
              kind === "h" ? <h3 key={i}>{text}</h3> : <p key={i} className={kind === "li" ? "li" : undefined}>{text}</p>,
            )}
          </div>
        </details>
      ))}
    </section>
  );
}
