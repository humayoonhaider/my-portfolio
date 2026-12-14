import { ArrowUpRight, GitFork, ExternalLink, Mail, X } from "lucide-react";

import { useState } from "react";
import { useReveal } from "../hooks/useReveal";
import "./ContactMe.css";

function ContactMe() {
  const [isMessageOpen, setIsMessageOpen] = useState(false);

  const [headingRef, headingVisible] = useReveal();
  const [ctaRef, ctaVisible] = useReveal();
  const [linksRef, linksVisible] = useReveal({ threshold: 0.1 });

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(
      `New project enquiry — ${data.get("projectType") || "Web project"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${data.get("name") || ""}`,
        `Business / school: ${data.get("business") || ""}`,
        `Email: ${data.get("email") || ""}`,
        `Project type: ${data.get("projectType") || ""}`,
        "",
        data.get("message") || "",
      ].join("\n")
    );
    window.location.href = `mailto:humayoonkhan003@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact" id="contactMe">
      {/* ================= SECTION HEADING ================= */}
      <div
        ref={headingRef}
        className={`section-heading reveal ${
          headingVisible ? "is-visible" : ""
        }`}
      >
        <span className="section-tag">HAVE A PROJECT IN MIND?</span>

        <h2>LET'S BUILD SOMETHING GREAT.</h2>

        <p>
          Tell me what is stuck in spreadsheets or manual admin work, and
          I will reply with honest next steps for your project.
        </p>
      </div>

      {/* ================= CONTACT MAIN ================= */}
      <div className={`contact-main ${isMessageOpen ? "is-open" : ""}`}>
        {/* ================= CTA AREA ================= */}
        <div
          ref={ctaRef}
          className={`contact-cta reveal-scale ${
            ctaVisible ? "is-visible" : ""
          }`}
        >
          <span className="contact-label section-tag">READY TO BUILD?</span>

          <h3>Let's create something worth building.</h3>

          <p>
            I build management systems, booking websites, and custom MERN
            web apps for schools, academies, and small businesses. Based in
            Pakistan (PKT).
          </p>

          {/* Quick Message Button */}
          <button
            type="button"
            className="quick-message-button"
            onClick={() => setIsMessageOpen(!isMessageOpen)}
            aria-expanded={isMessageOpen}
            aria-controls="quick-message-form"
          >
            {isMessageOpen ? (
              <>
                CLOSE MESSAGE
                <X aria-hidden="true" />
              </>
            ) : (
              <>
                QUICK MESSAGE
                <ArrowUpRight aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        {/* ================= QUICK MESSAGE FORM ================= */}
        {isMessageOpen && (
          <div id="quick-message-form" className="quick-message-form">
            <div className="form-heading">
              <span className="section-tag">QUICK MESSAGE</span>

              <h3>Tell me about your project.</h3>

              <p>
                Share a few details and this opens a pre-filled email to me —
                no account or backend needed.
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="name">NAME</label>
                <input type="text" id="name" name="name" placeholder="Your name" autoComplete="name" required />
              </div>
              <div className="form-field">
                <label htmlFor="business">BUSINESS / SCHOOL</label>
                <input type="text" id="business" name="business" placeholder="Your school, academy, or business" autoComplete="organization" />
              </div>
              <div className="form-field">
                <label htmlFor="email">EMAIL</label>
                <input type="email" id="email" name="email" placeholder="you@example.com" autoComplete="email" required />
              </div>
              <div className="form-field">
                <label htmlFor="projectType">PROJECT TYPE</label>
                <select id="projectType" name="projectType" defaultValue="Management System / Admin Dashboard">
                  <option>Management System / Admin Dashboard</option>
                  <option>Business Website + Booking / Enquiry Flow</option>
                  <option>Custom MERN Web App / MVP</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="message">MESSAGE</label>
                <textarea id="message" name="message" rows="6" placeholder="What do you need built? e.g. student records, attendance, and fees in one dashboard..." required />
              </div>
              <button type="submit" className="send-message-button">
                SEND VIA EMAIL
                <ArrowUpRight aria-hidden="true" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ================= DIRECT CONTACT LINKS ================= */}
      <div
        ref={linksRef}
        className={`contact-links reveal-stagger ${
          linksVisible ? "is-visible" : ""
        }`}
      >
        {/* ================= EMAIL ================= */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=humayoonkhan003@gmail.com"
          className="contact-link"
          aria-label="Send an email to Muhammad Humayoon"
        >
          <span className="contact-number">
            01 {")"}
            <Mail aria-hidden="true" />
            EMAIL
          </span>

          <div className="contact-link-content">
            <strong>humayoonkhan003@gmail.com</strong>

            <ArrowUpRight className="contact-link-arrow" aria-hidden="true" />
          </div>
        </a>

        {/* ================= GITHUB ================= */}
        <a
          href="https://github.com/humayoonhaider"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Muhammad Humayoon's GitHub profile"
        >
          <span className="contact-number">
            02 {")"}
            <GitFork aria-hidden="true" />
            GITHUB
          </span>

          <div className="btn-primary">
            <span>VIEW MY GITHUB</span>

            <ArrowUpRight className="contact-link-arrow" aria-hidden="true" />
          </div>
        </a>

        {/* ================= LINKEDIN ================= */}
        <a
          href="https://www.linkedin.com/in/muhammad-humayoon-790437434/"
          className="contact-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Muhammad Humayoon on LinkedIn"
        >
          <span className="contact-number">
            03 {")"}
            <ExternalLink aria-hidden="true" />
            LINKEDIN
          </span>

          <div className="btn-secondary">
            <span>CONNECT ON LINKEDIN</span>

            <ArrowUpRight className="contact-link-arrow" aria-hidden="true" />
          </div>
        </a>
      </div>
    </section>
  );
}

export default ContactMe;
