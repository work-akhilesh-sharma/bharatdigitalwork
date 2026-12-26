import Link from "next/link";
import FooterYear from "./FooterYear";
import { wrap } from "../ui/UI";
import NavLink from "../ui/NavLink";

const columns = [
  { 
    title: "Services",
    links: [
      {name: "Content Production", href: "/services", ready: false},
      {name: "Social Media", href: "/services", ready: false},
      {name: "Performance Marketing", href: "/services", ready: false }
    ] 
  },
  { 
    title: "Company",
    links: [
      {name: "About", href: "/about", ready: false},
      {name: "Work", href: "/work", ready: false},
      {name: "Contact", href: "/contact", ready: false}
    ] 
  },
  { 
    title: "Legal",
    links: [
      {name: "Privacy", href: "/privacy", ready: false},
      {name: "Terms", href: "/terms", ready: false}
    ] 
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-sand pt-10 pb-4 text-ink/70">
      <div className={wrap}>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg-grid-cols-4">
          <div>
            <h3 className="mb-2 font-semibold text-ink">Bharat Digital Work</h3>
            <p className="max-w-md text-sm leading-relaxed">We build stunning, responsive websites and deliver result-driven digital marketing solutions to help your business grow online, attract more customers, and strengthen your brand presence.</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-2 font-semibold text-ink">{col.title}</h3>
              <ul className="grid gap-1.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.name}>
                    <NavLink href={l.href} ready={l.ready} className="hover:text-leaf">
                      {l.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-line py-4 text-sm">
          <FooterYear />
          <span>Made with Passion</span>
        </div>
      </div>
    </footer>
  );
}
