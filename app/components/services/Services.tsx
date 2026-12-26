import { services } from "@/data/content";
import { Section, Bullets, card } from "../ui/UI";

export default function Services() {
  return (
    <Section id="services" title="Core services, end to end" tint>
        <div id="industries" className="grid gap-4 md:grid-cols-3">
            {services.map((s, i) => (
                <article key={s.title} className={`${card} ${i === 0 ? "md:row-span-2" : ""}`}>
                  <span className="text-sm text-ink/50">0{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  {s.note && <p className="text-sm">{s.note}</p>}
                  <Bullets items={s.points} />  
                </article>
            ))}
        </div>
    </Section>
  );
}
