import { timeline } from "@/content/portfolio";

export function Experience() {
  return (
    <section id="experience">
      <h2>Experience and education</h2>
      <ol>
        {timeline.map((t) => (
          <li key={t.title} className={t.current ? "now" : undefined}>
            <h3>{t.title}</h3>
            <span>{t.meta}</span>
            <p>{t.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
