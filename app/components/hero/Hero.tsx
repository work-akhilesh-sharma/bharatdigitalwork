import { contactHref, metrics } from "@/data/content";
import HeroArt from "./HeroArt";
import { Button } from "../ui/UI";

export default function Hero() {
  return (
    <section className="-mt-20 grid lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 pb-14 pt-14 sm:px-10 lg:pl-[max(6vw,calc((100vw-1800px)/2+6vw))] lg:pr-12">
        <p className="mb-5 w-fit rounded-full border border-line bg-sand px-3 py-1 text-xs">Creative production by King15 Production House</p>
        <h1 className="font-serif text-5xl leading-[1.02] sm:text-6xl xl:text-7xl">
          Build Your Brand.<br />Create Demand.<br /><span className="text-clay">Grow Your Business.</span>
        </h1>
        <p className="mt-5 max-w-lg text-lg text-ink/70">We combine content production, digital marketing and technology to help businesses build a stronger digital presence and generate measurable growth.</p>
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <Button href={contactHref}>Start a Project</Button>
          <a href="#work" className="text-sm font-medium underline underline-offset-4">View Our Work</a>
        </div>
        <dl className="mt-9 flex flex-wrap gap-6 border-t border-line pt-4 text-sm">
          {[[metrics.brands, "brands"], [metrics.roas, "avg. ROAS"], ["4K", "commercial quality"]].map(([v, l]) => (
            <div key={l} className="flex items-baseline gap-2"><dt className="text-lg font-bold">{v}</dt><dd className="text-ink/60">{l}</dd></div>
          ))}
        </dl>
      </div>
      <HeroArt />
    </section>
  );
}
