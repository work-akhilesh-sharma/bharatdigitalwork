import CaseStudy from "./components/case-study/CaseStudy";
import CTABanner from "./components/cta-banner/CTABanner";
import Footer from "./components/footer/Footer";
import GrowthEngine from "./components/growth-engine/GrowthEngine";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
import ProblemSolution from "./components/problem-solution/ProblemSolution";
import Retainers from "./components/retainers/Retainers";
import Services from "./components/services/Services";
import WhatsAppButton from "./components/whatsapp-button/WhatsAppButton";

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
    <div className="shell">
      <Header />
      <main className="main">
        <Hero />
        <ProblemSolution />
        <Services />
        <GrowthEngine />
        <CaseStudy />
        <Retainers />
        <CTABanner />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
