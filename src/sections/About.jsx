import React from "react";

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-container">

        <div className="section-label">
          <span>01 / ABOUT ME</span>
        </div>

        <div className="about-content">
          <h2>
            Turning ideas into
            <span> reliable digital products.</span>
          </h2>

          <p>
            I'm Ayush Solanki, a Software Developer with 2+ years
            of experience building and maintaining production-grade
            mobile applications.
          </p>

          <p>
            My primary expertise lies in React Native and TypeScript,
            where I've worked on cross-platform applications,
            third-party integrations, authentication flows,
            push notifications and application performance.
          </p>

          <p>
            Beyond mobile development, I also work with React.js
            and Next.js. I enjoy learning new technologies,
            solving engineering challenges and taking ownership
            of features from initial requirements to production.
          </p>
        </div>

        <div className="about-stats">
          <div className="stat-item">
            <h3>2+</h3>
            <p>Years of Experience</p>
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

      </div>
    </section>
  );
}

export default About;
