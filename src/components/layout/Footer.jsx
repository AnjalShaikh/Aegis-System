import { companyInfo } from "../../data/siteData";

function Footer() {
  return (
    <footer>
      <div className="container footer-row">
        <div>
          © {companyInfo.establishedYear} {companyInfo.name}
        </div>
        <div>
          {companyInfo.city} | {companyInfo.email}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
