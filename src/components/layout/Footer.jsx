import { Link } from "react-router-dom";
import { companyInfo, navLinks } from "../../data/siteData";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-brand-name">{companyInfo.name}</div>
          <p className="footer-tagline">{companyInfo.tagline}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-contact">
          <p>{companyInfo.city}</p>
          <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          &copy; {companyInfo.establishedYear}–{currentYear} {companyInfo.name}. All rights reserved.
        </span>
        <span>{companyInfo.industry}</span>
      </div>
    </footer>
  );
}

export default Footer;
