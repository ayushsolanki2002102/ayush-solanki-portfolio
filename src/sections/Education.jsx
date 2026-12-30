
import React from "react";
import Reveal from "../components/Reveal";

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-container">

        <Reveal>
          <div className="section-label">
            <span>05 / EDUCATION</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="section-title">
            Academic <span>background.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <div className="education-card">

            <div className="education-headings">
              <span className="education-date">
                2021 — 2025
              </span>

              <h3>
                Bachelor of Engineering
              </h3>

              <h4>
                Computer Science & Engineering
              </h4>

              <p>
                Chitkara University, Baddi
              </p>
            </div>

            <div className="education-score">
              <span>CGPA</span>
              <h3>8.97</h3>
            </div>

          </div>
        </Reveal>

        <Reveal delay={350}>
          <p className="education-description">
            Active member of university societies, developing
            communication, leadership, teamwork and organizational
            skills through various events and activities.
          </p>
        </Reveal>

      </div>
    </section>
  );
}

export default Education;
