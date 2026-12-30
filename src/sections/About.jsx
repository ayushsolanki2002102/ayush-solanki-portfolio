
import React from "react";
import Reveal from "../components/Reveal";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">

        <Reveal>
          <div className="section-label">
            <span>01 / ABOUT ME</span>
          </div>
        </Reveal>

        <div className="about-content">
          <Reveal delay={100}>
            <h2>
              Turning ideas into
              <span> reliable digital products.</span>
            </h2>
          </Reveal>

          <Reveal delay={200}>
            <p>
              I'm Ayush Solanki, a Software Developer with 2+ years
              of experience building and maintaining production-grade
              mobile applications.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <p>
              My primary expertise lies in React Native and TypeScript,
              where I've worked on cross-platform applications,
              third-party integrations, authentication flows,
              push notifications and application performance.
            </p>
          </Reveal>

          <Reveal delay={400}>
            <p>
              Beyond mobile development, I also work with React.js
              and Next.js. I enjoy learning new technologies,
              solving engineering challenges and taking ownership
              of features from initial requirements to production.
            </p>
          </Reveal>
        </div>

        <Reveal delay={500}>
          <div className="about-stats">
            <div className="stat-item">
              <h3>2+</h3>
               <p>Years of Professional Experience</p>
            </div>

            <div className="stat-item">
              <h3>8.97</h3>
              <p>University CGPA</p>
            </div>

            <div className="stat-item">
              <h3>2</h3>
              <p>Featured Projects</p>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default About;
