const AGENCY = "Bharat Digital Work";

const testimonial = {
  quote:
    "We initially contacted King15 for content production. The team understood our requirements and helped us create content that was much more professional and consistent.",
  name: "Vishal Kwatra",
  role: "Director, Anytime Fitness",
  service: "Content Production + Social Media",
};

const impact = {
  quote:
    "Before working with the team, we were only creating content occasionally. They helped us build a consistent content system and manage our advertising.",
  client: "Anytime Fitness",
  industry: "Fitness",
  services: "Content Production, Social Media, Advertising",
  before: "Content created occasionally",
  after: "Consistent content system, managed advertising",
  // Add only verified numbers. Leave empty to hide the metrics row.
  metrics: [] as { label: string; before: string; after: string }[],
};

type Work = { title: string; client: string; by: "king15" | "agency"; note: string };
const work: Work[] = [
  { title: "Gym content and social media", client: "Anytime Fitness", by: "king15", note: "Photo, video and social content." },
  { title: "Project title", client: "Client name", by: "agency", note: "Short description of the work." },
  { title: "Project title", client: "Client name", by: "king15", note: "Short description of the work." },
];

const path = [
  { title: "Software engineering", text: "Where we learned to build and systemise." },
  { title: "Photography and video", text: "Where the work became visual production." },
  { title: "Business growth", text: "Where content met distribution and customers." },
];
// ------------------------------------------------------------------------

export default function Home() {
  return (
    <div className="sections">
      {/* Testimonial */}
      <section className="testimonial" aria-labelledby="t-title">
        <h2 id="t-title" className="sr-only">Client testimonial</h2>
        <blockquote className="testimonial__quote">
          <p>“{testimonial.quote}”</p>
        </blockquote>
        <div className="testimonial__meta">
          <div className="avatar" aria-hidden="true">
            {testimonial.name.split(" ").map((w) => w[0]).join("")}
          </div>
          <div>
            <strong>{testimonial.name}</strong>
            <div className="muted">{testimonial.role}</div>
          </div>
          <span className="tag">Service: {testimonial.service}</span>
        </div>
      </section>

      {/* Business impact */}
      <section className="impact" aria-labelledby="i-title">
        <div className="section-head">
          <h2 id="i-title">Business impact</h2>
        </div>

        <div className="impact__grid">
          <blockquote className="impact__quote">
            <p>“{impact.quote}”</p>
          </blockquote>

          <dl className="facts">
            <div><dt>Client</dt><dd>{impact.client}</dd></div>
            <div><dt>Industry</dt><dd>{impact.industry}</dd></div>
            <div><dt>Services</dt><dd>{impact.services}</dd></div>
          </dl>
        </div>

        <div className="ba">
          <div className="ba__side">
            <span className="muted">Before</span>
            <p>{impact.before}</p>
          </div>
          <span className="ba__arrow" aria-hidden="true">→</span>
          <div className="ba__side ba__side--after">
            <span className="muted">After</span>
            <p>{impact.after}</p>
          </div>
        </div>

        {impact.metrics.length > 0 && (
          <ul className="metrics">
            {impact.metrics.map((m) => (
              <li key={m.label} className="panel">
                <span className="muted">{m.label}</span>
                <p className="metrics__row">
                  <s>{m.before}</s> → <strong>{m.after}</strong>
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Selected work */}
      <section aria-labelledby="w-title">
        <div className="section-head">
          <h2 id="w-title">Selected work</h2>
          <p className="muted">
            Some of this work predates {AGENCY}. Each project says who made it.
          </p>
        </div>

        <div className="work">
          {work.map((w, i) => (
            <article key={i} className="panel work__card">
              <span className={`badge badge--${w.by}`}>
                {w.by === "king15"
                  ? "Production by King15"
                  : `Marketing / Digital work by ${AGENCY}`}
              </span>
              <h3>{w.title}</h3>
              <p className="muted">{w.client}</p>
              <p>{w.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Our story */}
      <section className="story" aria-labelledby="s-title">
        <div>
          <h2 id="s-title">We started with the camera, then built everything around it</h2>
        </div>
        <div className="story__body">
          <p>
            Our work began in visual production. Over time, working closely with
            businesses showed us that great content alone isn’t enough.
            Businesses also need a digital presence, distribution and customer
            acquisition.
          </p>
          <p>
            That led us to combine creative production, technology and digital
            marketing into one integrated workflow.
          </p>

          <ol className="path">
            {path.map((p, i) => (
              <li key={p.title}>
                <strong>{p.title}</strong>
                <span className="muted">{p.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
