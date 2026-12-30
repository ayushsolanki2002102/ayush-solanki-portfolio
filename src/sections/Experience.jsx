import React from "react";
import Reveal from "../components/Reveal";

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-container">
        <Reveal>
          <div className="section-label">
            <span>02 / EXPERIENCE</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="section-title">
            My professional <span>journey.</span>
          </h2>
        </Reveal>

        <div className="experience-card">
          <Reveal delay={200}>
            <div className="experience-top">
              <div className="experience-headings">
                <h3>Software Engineer</h3>
                <h4>GeekyAnts Pvt. Ltd.</h4>
                <p>Bangalore, India · On-site</p>
              </div>

              <span className="experience-date">May 2024 — June 2026</span>
            </div>
          </Reveal>

          <p className="experience-description">
            Worked on production-grade mobile applications, contributing to
            feature development, integrations, testing, releases and
            post-production support.
          </p>

          <Reveal delay={300}>
            <ul className="experience-list">
              <li>
                Owned features from requirement analysis and technical POCs to
                implementation and production rollout.
              </li>

              <li>
                Developed reusable UI components and integrated backend
                services, third-party SDKs and authentication flows.
              </li>

              <li>
                Implemented notifications, deep linking and platform-specific
                Android and iOS functionality.
              </li>

              <li>
                Collaborated with backend engineers, QA, designers and clients
                through code reviews, sprint planning and technical discussions.
              </li>

              <li>
                Managed production releases, investigated device-specific issues
                and improved application stability.
              </li>
            </ul>
          </Reveal>

          <Reveal delay={400}>
            <div className="experience-tags">
              {[
                "React Native",
                "TypeScript",
                "JavaScript",
                "REST APIs",
                "Firebase",
                "Next.js",
                "Swift",
                "GitHub",
                "EAS",
              ].map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Experience;
