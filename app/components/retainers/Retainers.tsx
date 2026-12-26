import { retainers } from "@/data/content";
import { Section, Bullets, card } from "../ui/UI";

export default function Retainers() {
  return (
    <Section title="Scalable retainer partnerships">
      <div className="grid gap-4 md:grid-cols-3">
        {retainers.map((r) => (
          <article key={r.title} className={card}>
            <h3 className="flex flex-wrap items-center gap-2 text-lg font-semibold">
              {r.title}
              {r.popular && <span className="rounded bg-[#f6e4c8] px-2 py-0.5 text-xs text-clay">Most popular</span>}
            </h3>
            <p className="text-sm">{r.sub}</p>
            <Bullets items={r.points} />
          </article>
        ))}
      </div>
    </Section>
  );
}
