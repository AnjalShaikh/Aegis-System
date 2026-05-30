import Seo from "../components/common/Seo";
import HeroSection from "../components/sections/HeroSection";
import ServiceGrid from "../components/sections/ServiceGrid";
import { services } from "../data/siteData";
import { Link } from "react-router-dom";

const serviceHighlights = [
  {
    title: "Enterprise Threat Readiness",
    description:
      "Proactive assessments and response planning to reduce risk exposure across your digital ecosystem.",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "IAM Program Modernization",
    description:
      "End-to-end IAM strategy with role governance, secure onboarding flows, and least-privilege access.",
    image:
      "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cloud Security Engineering",
    description:
      "Architecture hardening, policy controls, and runtime visibility for multi-cloud and hybrid environments.",
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  },
];

const deliveryModel = [
  {
    title: "Discovery & Risk Mapping",
    description:
      "We evaluate infrastructure, access patterns, and security controls to identify priority risks.",
  },
  {
    title: "Solution Blueprint",
    description:
      "Our architects define a practical, scalable roadmap based on your business and compliance goals.",
  },
  {
    title: "Implementation & Integration",
    description:
      "We deploy controls and integrate identity, cloud, and monitoring solutions with minimal disruption.",
  },
  {
    title: "Continuous Improvement",
    description:
      "We review results, tune controls, and support teams with long-term governance recommendations.",
  },
];

const servicePlans = [
  {
    name: "Advisory Sprint",
    bestFor: "Early-stage security planning",
    points: ["2-4 week engagement", "Risk and architecture review", "Executive action plan"],
  },
  {
    name: "Implementation Program",
    bestFor: "Organizations scaling security",
    points: ["Hands-on deployment", "IAM and cloud controls", "Operational handover"],
  },
  {
    name: "Managed Security Partnership",
    bestFor: "Long-term security maturity",
    points: ["Continuous advisory support", "Periodic posture reviews", "Compliance readiness guidance"],
  },
];

function ServicesPage() {
  return (
    <>
      <Seo
        title="Services | Aegis Systems"
        description="Explore Aegis Systems services in IAM, cybersecurity consulting, cloud security, and strategic IT consulting."
        path="/services"
      />
      <HeroSection
        title="Our Services"
        subtitle="Security-led consulting and enterprise-grade technology solutions."
      />

      <section>
        <div className="container">
          <h2>Strategic Services for Digital Enterprises</h2>
          <p className="lead">
            We combine consulting expertise with implementation capability to help
            organizations reduce risk, accelerate transformation, and build resilient
            security foundations.
          </p>
          <div className="services-highlight-grid">
            {serviceHighlights.map((item) => (
              <article className="services-highlight-card" key={item.title}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="services-highlight-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ServiceGrid items={services} />

      <section className="services-process-section">
        <div className="container">
          <h2>Our Delivery Model</h2>
          <div className="services-process-grid">
            {deliveryModel.map((step, index) => (
              <article className="services-process-card" key={step.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2>Flexible Engagement Options</h2>
          <div className="services-plan-grid">
            {servicePlans.map((plan) => (
              <article className="services-plan-card" key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="services-plan-subtitle">Best for: {plan.bestFor}</p>
                <ul>
                  {plan.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-cta-section">
        <div className="container services-cta-box">
          <h2>Need a Custom Security Roadmap?</h2>
          <p>
            Talk to our experts for a tailored plan aligned with your business,
            cloud strategy, and compliance requirements.
          </p>
          <Link to="/contact" className="cta-link">
            Request Consultation
          </Link>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
