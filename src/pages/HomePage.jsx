import Seo from "../components/common/Seo";
import HeroSection from "../components/sections/HeroSection";
import SectionIntro from "../components/sections/SectionIntro";
import ServiceGrid from "../components/sections/ServiceGrid";
import { Link } from "react-router-dom";
import { companyInfo, services } from "../data/siteData";

const highlights = [
  {
    title: "24x7 Security Monitoring",
    description:
      "Continuous visibility and threat monitoring support for business-critical environments.",
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Identity-First Security",
    description:
      "Modern IAM architecture with SSO, MFA, and governance controls for every user lifecycle stage.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Cloud Compliance Assurance",
    description:
      "Best-practice implementation for secure cloud adoption with compliance readiness.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=80",
  },
];

const stats = [
  { value: "120+", label: "Security Assessments Delivered" },
  { value: "95%", label: "Critical Risks Reduced in Initial Phase" },
  { value: "40+", label: "Enterprise Security Programs Supported" },
  { value: "24/7", label: "Advisory and Incident Guidance" },
];

const deliverySteps = [
  {
    title: "Assess",
    description:
      "We evaluate your current security posture, architecture, and risk exposure.",
  },
  {
    title: "Design",
    description:
      "We create a pragmatic roadmap aligned with your business and compliance goals.",
  },
  {
    title: "Implement",
    description:
      "We deploy scalable controls, IAM workflows, and cloud security guardrails.",
  },
  {
    title: "Optimize",
    description:
      "We continuously improve controls, monitoring, and governance outcomes.",
  },
];

function HomePage() {
  return (
    <>
      <Seo
        title="Aegis Systems | Securing Digital Enterprises"
        description="Aegis Systems delivers secure, scalable, and enterprise-grade IT solutions in cybersecurity, IAM, and cloud security."
      />
  <HeroSection
  slides={[
    {
      badge: companyInfo.industry,
      title: "Securing Digital Enterprises",
      subtitle: "We deliver secure, scalable, and enterprise-grade IT solutions to help organizations protect and optimize their digital infrastructure.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    },
    {
      badge: companyInfo.industry,
      title: "Identity-First Security",
      subtitle: "Modern IAM architecture with SSO, MFA, and governance controls for every user lifecycle stage.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    },
    {
      badge: companyInfo.industry,
      title: "Cloud Compliance Assurance",
      subtitle: "Best-practice implementation for secure cloud adoption with compliance readiness across your infrastructure.",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
    },
  ]}
/>
      <SectionIntro
        title="Trusted Security & Technology Partner"
        description="Aegis Systems is an IT services and consulting firm specializing in cybersecurity, identity and access management (IAM), and cloud security solutions. We help organizations design, implement, and manage secure, scalable, and enterprise-grade technology infrastructures."
      />

      <section>
        <div className="container">
          <h2>Security Outcomes That Matter</h2>
          <p className="lead">
            Our teams combine advisory depth with implementation expertise so you
            can strengthen resilience, reduce operational risk, and accelerate
            secure growth.
          </p>
          <div className="image-grid">
            {highlights.map((item) => (
              <article key={item.title} className="image-card">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="image-card-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

     
        <ServiceGrid items={services} />
  

      <section className="metrics-section">
        <div className="container">
          <h2>Impact at a Glance</h2>
          <div className="metrics-grid">
            {stats.map((item) => (
              <article key={item.label} className="metric-card">
                <h3>{item.value}</h3>
                <p>{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container two-column">
          <div>
            <h2>How We Deliver Projects</h2>
            <p className="lead">
              Every engagement follows a structured and transparent model that helps
              teams move from risk discovery to measurable security maturity.
            </p>
            <div className="steps-list">
              {deliverySteps.map((step, index) => (
                <article key={step.title} className="step-card">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <div className="feature-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1200&q=80"
              alt="Enterprise cybersecurity operations center"
              className="feature-image"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container cta-box">
          <h2>Build a Secure Digital Foundation with {companyInfo.name}</h2>
          <p>
            From strategy to implementation, we help enterprises modernize
            infrastructure without compromising security or compliance.
          </p>
          <Link to="/contact" className="cta-link">Talk to Our Experts</Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
