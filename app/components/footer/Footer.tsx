import Link from "next/link";
import FooterYear from "./FooterYear";

const columns = [
  { title: "Product", links: ["Features", "Pricing", "Changelog"] },
  { title: "Company", links: ["About", "Careers", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <h3>Bharat Digital Work</h3>
            <p>We build stunning, responsive websites and deliver result-driven digital marketing solutions to help your business grow online, attract more customers, and strengthen your brand presence.</p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((name) => (
                  <li key={name}>
                    <Link href={`/${name.toLowerCase()}`}>{name}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <FooterYear />
          <span>Made with Passion</span>
        </div>
      </div>
    </footer>
  );
}
