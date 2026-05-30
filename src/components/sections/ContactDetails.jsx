import { companyInfo } from "../../data/siteData";

function ContactDetails() {
  return (
    <div className="contact-info">
      <p>
        <strong>Address:</strong> {companyInfo.address}
      </p>
      <p>
        <strong>Email:</strong> <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
      </p>
      <p>
        <strong>Website:</strong> <a href={companyInfo.website}>{companyInfo.website}</a>
      </p>
    </div>
  );
}

export default ContactDetails;
