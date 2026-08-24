import { useState } from "react";

const initialFormData = { name: "", email: "", message: "" };

function ContactForm() {
  const [formData, setFormData] = useState(initialFormData);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousValue) => ({ ...previousValue, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://formspree.io/f/mvzjanbo", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(event.target),
      });

      if (response.ok) {
        setStatus("success");
        setFormData(initialFormData);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required />

      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />

      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" value={formData.message} onChange={handleChange} required />

      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="success-message">Thank you for contacting us. We will get back to you shortly.</p>
      )}
      {status === "error" && (
        <p className="error-message">Something went wrong. Please try emailing us directly.</p>
      )}
    </form>
  );
}

export default ContactForm;