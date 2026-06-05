import "./Footer.css";

const FOOTER_COLUMNS = [
  {
    title: "Quick links",
    links: [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Service", href: "#services" },
      { label: "Portfolio", href: "#portfolio" },
    ],
  },
  {
    title: "Company info",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms & Condition", href: "#" },
      { label: "Cookie Policy", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    title: "Contact us",
    links: [
      { label: "+1 (555) 123-4567", href: "tel:+15551234567" },
      { label: "hello@clarion.com", href: "mailto:hello@clarion.com" },
      { label: "123 Business Ave, Suite 100", href: "#" },
      { label: "San Francisco, CA", href: "#" },
    ],
  },
  {
    title: "Social media",
    links: [
      { label: "LinkedIn", href: "#" },
      { label: "Twitter", href: "#" },
      { label: "Instagram", href: "#" },
      { label: "Facebook", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="footer__col">
              <h3 className="footer__col-title">{col.title}</h3>
              <ul className="footer__links">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="footer__link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="footer__copy">Copyright © 2023 Clarion.com</p>
      </div>
    </footer>
  );
}
