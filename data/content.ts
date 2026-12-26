export const navLinks = [
  { href: "/", label: "Home", ready: true },
  { href: "/services", label: "Services", ready: false },
  { href: "/industries", label: "Industries", ready: false },
  { href: "/work", label: "Work", ready: false },
  { href: "/process", label: "Process", ready: false },
  { href: "/about", label: "About", ready: false },
  { href: "/products", label: "Products", ready: false },
  { href: "/insights", label: "Insights", ready: false },
  { href: "/contact", label: "Contact", ready: false },
];

export const site = {
  whatsapp: "918802890848", // TODO: real number, country code first
  email: "king15photographer@gmail.com", // TODO: confirm
};
export const contactHref = `mailto:${site.email}?subject=Start%20a%20Project`;

export const nav = ["Services", "Work", "Industries", "Process"].map((label) => ({ label, href: `/#${label.toLowerCase()}` }));

// TODO: verify every figure before launch (the project plan forbids unverified metrics)
export const metrics = { brands: "40+", roas: "3.4x", assets: "40+" };

export const problems = [
  { title: "Separate photographer & video team", points: ["Disconnected visuals", "Poor brief execution", "Inconsistent quality"] },
  { title: "Separate ads vendor & agencies", points: ["High spend", "Low creative context", "Poor ROAS"] },
];
export const solution = ["Complete creative production", "Real performance marketing", "Data-backed scaling", "Unified accountability"];

export const services = [
  { title: "Content Production", note: "Powered by King15 Production House", points: ["4K TVCs and brand videos", "Reels", "Product and commercial shoots", "Professional editing"] },
  { title: "Social Media", points: ["Content calendars", "Creative direction and captions", "Consistent publishing"] },
  { title: "Performance Marketing", points: ["Meta and Google Ads", "Retargeting and ROAS optimisation"] },
  { title: "Websites & Landing Pages", points: ["Mobile-first UI/UX", "Lead capture integrations"] },
  { title: "Local Digital Presence", points: ["Google Business Profile and Maps", "Local reputation"] },
];

export const stages = [
  ["Discover", "Understand business"], ["Strategize", "Growth plan"], ["Create", "Photo, video and design by King15"],
  ["Publish", "Social presence"], ["Advertise", "Meta and Google ads"], ["Optimize", "Data tuning"], ["Scale", "Expand winners"],
];

export const retainers = [
  { title: "Content Retainer", sub: "King15 content engine", points: ["Planned shoots", "Reels and brand photos", "Video and photo editing"] },
  { title: "Content + Marketing", sub: "Content, social and Meta ads", popular: true, points: ["Full content production", "Social media management", "Ad spend paid directly by you"] },
  { title: "Growth Partner", sub: "Your complete digital department", points: ["Content, social, Meta and Google ads", "Website or landing page", "Monthly ROI reporting"] },
];
