import Seo from "../components/common/Seo";
import HeroSection from "../components/sections/HeroSection";
import SectionIntro from "../components/sections/SectionIntro";
import { companyInfo } from "../data/siteData";

const team = [
  {
    name: "Rajan Mehta",
    role: "Founder & CEO",
    bio: "20+ years in enterprise IT and cybersecurity, formerly with Deloitte and IBM Security.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Priya Nair",
    role: "Head of IAM Practice",
    bio: "Identity and access management specialist with deep expertise in SailPoint, Okta, and CyberArk.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Arjun Desai",
    role: "Cloud Security Lead",
    bio: "AWS and Azure certified architect focused on cloud compliance, zero-trust, and DevSecOps.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
  },
];

const values = [
  {
    icon: "🔒",
    title: "Security First",
    description:
      "Every solution we design puts security at the center — not as an afterthought, but as a foundation.",
  },
  {
    icon: "🤝",
    title: "Client Partnership",
    description:
      "We embed ourselves as a trusted extension of your team, not just a vendor delivering a project.",
  },
  {
    icon: "📈",
    title: "Continuous Improvement",
    description:
      "The threat landscape evolves — so do we. We stay ahead so your organization stays protected.",
  },
  {
    icon: "💬",
    title: "Transparency",
    description:
      "Clear communication, honest assessments, and no jargon. You always know where you stand.",
  },
];

const differentiators = [
  {
    title: "Deep Domain Expertise",
    description:
      "Our consultants average 12+ years in cybersecurity, IAM, and cloud — not generalists, but specialists.",
  },
  {
    title: "Pune-Based, Globally Aligned",
    description:
      "Headquartered in Pune with experience delivering programs for enterprises across India, the US, and Europe.",
  },
  {
    title: "Vendor-Agnostic Approach",
    description:
      "We recommend what's right for your environment, not what earns us the highest margin.",
  },
  {
    title: "End-to-End Delivery",
    description:
      "From initial assessment to full implementation and ongoing optimization — we see engagements through.",
  },
  {
    title: "Compliance Ready",
    description:
      "We align every program with relevant frameworks — ISO 27001, SOC 2, NIST, and more.",
  },
  {
    title: "Rapid Time-to-Value",
    description:
      "Structured delivery models ensure you see measurable risk reduction within the first engagement phase.",
  },
];

function AboutPage() {
  return (
    <>
      <Seo
        title="About Us | Aegis Systems"
        description="Aegis Systems is a Pune-based IT services and consulting company focused on cybersecurity, IAM, and cloud security."
        path="/about"
      />
      <HeroSection
        title="About Aegis Systems"
        subtitle="Aegis Systems is a Pune-based IT services and consulting company focused on delivering secure and scalable technology solutions."
      />

   {/* Who We Are */}
<section>
  <div className="container two-column">
    <div>
      <h2>Who We Are</h2>
      <p className="lead">
        With expertise in cybersecurity, identity and access management, and cloud security,
        we help businesses strengthen their digital ecosystem and ensure compliance with
        modern security standards.
      </p>
      <ul className="about-facts-list">
        <li>
          <span className="about-facts-icon">🔐</span>
          <div>
            <strong>Cybersecurity & IAM Focus</strong>
            <p>Specialists in identity governance, access management, and cloud security — not generalists.</p>
          </div>
        </li>
        <li>
          <span className="about-facts-icon">🌐</span>
          <div>
            <strong>Global Delivery Experience</strong>
            <p>Delivered programs for enterprises across India, the US, and Europe.</p>
          </div>
        </li>
        <li>
          <span className="about-facts-icon">📋</span>
          <div>
            <strong>Compliance-Aligned</strong>
            <p>Every engagement is mapped to ISO 27001, SOC 2, NIST, and relevant industry frameworks.</p>
          </div>
        </li>
        <li>
          <span className="about-facts-icon">🤝</span>
          <div>
            <strong>Long-Term Partnerships</strong>
            <p>We don't just deliver and leave — we stay engaged to optimize and evolve your security posture.</p>
          </div>
        </li>
      </ul>
    </div>
    <div className="feature-image-wrapper">
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
        alt="Aegis Systems team collaborating"
        className="feature-image"
        loading="lazy"
      />
    </div>
  </div>
</section>


      {/* Mission & Values */}
      <section>
        <div className="container">
          <h2>Our Mission & Values</h2>
          <p className="lead">
            Our mission is to make enterprise-grade security accessible, practical, and
            sustainable for every organization we serve.
          </p>
          <div className="about-values-grid">
            {values.map((item) => (
              <article key={item.title} className="about-value-card">
                <span className="about-value-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="about-why-section">
        <div className="container">
          <h2>Why Choose Aegis Systems</h2>
          <p className="lead">
            There are many IT firms. Here's what makes working with us different.
          </p>
          <div className="about-why-grid">
            {differentiators.map((item) => (
              <article key={item.title} className="about-why-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section>
        <div className="container">
          <h2>Meet the Team</h2>
          <p className="lead">
            The people behind Aegis Systems bring decades of hands-on experience
            across the world's most complex security environments.
          </p>
          <div className="about-team-grid">
            {team.map((member) => (
              <article key={member.name} className="about-team-card">
                <img src={member.image} alt={member.name} loading="lazy" />
                <div className="about-team-content">
                  <h3>{member.name}</h3>
                  <p className="about-team-role">{member.role}</p>
                  <p>{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutPage;