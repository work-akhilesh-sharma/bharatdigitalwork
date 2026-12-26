import { stages } from "@/data/content";
import { Section } from "../ui/UI";

export default function GrowthEngine() {
  return (
    <Section id="process" title="Our 7-stage growth engine">
      <ol className="grid gap-6 lg:grid-cols-7 lg:gap-0">
        {stages.map(([name, text], i) => (
          <li key={name} className="relative flex items-center gap-4 lg:flex-col lg:gap-2 lg:text-center">
            {i < stages.length - 1 && (
              <span aria-hidden className="absolute left-1/2 top-5 hidden h-px w-full bg-leaf lg:block" />
            )}
            <span className="relative grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-white font-bold text-leaf shadow-sm">
              0{i + 1}
            </span>
            <div className="px-1">
              <h3 className="text-sm font-bold uppercase">{name}</h3>
              <p className="text-xs text-ink/60">{text}</p>
            </div>
          </li>
        ))}
      </ol>  
    </Section>
  );    
}
