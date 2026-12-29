
import React from "react";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">

        <div className="section-label">
          <span>06 / GET IN TOUCH</span>
        </div>

        <h2 className="contact-title">
          Have a project
          <br />
          in mind? <span>Let's talk.</span>
        </h2>

        <p className="section-intro">
          I'm always open to interesting conversations,
          collaboration and opportunities to build something meaningful.
        </p>

        <a
          href="mailto:ayushsolanki2002102@gmail.com"
          className="contact-email"
        >
          ayushsolanki2002102@gmail.com ↗
        </a>

        <div className="contact-links">

          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn ↗
          </a>

          <a href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>

        </div>

      </div>
    </section>
  );
}

export default Contact;
