import { NavLink } from "react-router-dom";
import { companyInfo, navLinks } from "../../data/siteData";

function Navbar() {
  return (
    <header>
      <div className="container navbar">
        <div className="brand-wrap">
          <img src="/Aegis-System/aegis-logo.svg" alt="Aegis Systems logo" className="brand-logo" />
          <div className="brand">{companyInfo.name}</div>
        </div>
        <nav aria-label="Main navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
