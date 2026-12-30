
import React from "react";
import Reveal from "../components/Reveal";

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-container">

        <Reveal>
          <div className="section-label">
            <span>06 / GET IN TOUCH</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="contact-title">
            Have a project
            <br />
            in mind? <span>Let's talk.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="section-intro">
            I'm always open to interesting conversations,
            collaboration and opportunities to build something meaningful.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <a
            href="mailto:ayushsolanki2002102@gmail.com"
            className="contact-email"
          >
            ayushsolanki2002102@gmail.com ↗
          </a>
        </Reveal>

        <Reveal delay={400}>
          <div className="contact-links">

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Contact;
