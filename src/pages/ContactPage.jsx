import Seo from "../components/common/Seo";
import HeroSection from "../components/sections/HeroSection";
import ContactDetails from "../components/sections/ContactDetails";
import ContactForm from "../components/sections/ContactForm";

function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us | Aegis Systems"
        description="Contact Aegis Systems in Pune for cybersecurity, IAM, cloud security, and IT consulting services."
        path="/contact"
      />
      <HeroSection
        title="Contact Us"
        subtitle="Let's discuss how to secure and scale your digital enterprise."
      />
      <section>
        <div className="container">
          <ContactDetails />
          <ContactForm />
        </div>
      </section>
    </>
  );
}

export default ContactPage;
