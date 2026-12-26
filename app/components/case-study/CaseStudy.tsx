import { metrics } from "@/data/content";
import { Section, card } from "../ui/UI";

export default function CaseStudy() {
  return (
    <Section id="work" title="Verified client success" tint>
      <div className="grid gap-4 md:grid-cols-2">
        <article className={card}>
          <h3 className="text-xl font-semibold">Anytime Fitness India</h3>
          <p className="text-sm text-ink/60">Content production and social media</p>
          <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <p><strong className="block text-3xl text-leaf">{metrics.roas}</strong>ROAS increase</p>
            <p><strong className="block text-3xl text-leaf">{metrics.assets}</strong>video assets produced by King15</p>
          </div>
        </article>
        <figure className={card}>
          <blockquote className="font-serif text-2xl leading-snug xl:text-3xl">“We initially contacted King15 for content production. The team understood our requirements and helped us create content that was much more professional and consistent.”</blockquote>
          <figcaption className="mt-4 text-sm"><strong>Vishal Kwatra</strong><br />Director, Anytime Fitness</figcaption>
        </figure>
      </div>
    </Section>
  );
}
