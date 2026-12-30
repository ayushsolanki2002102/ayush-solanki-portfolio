
import React from "react";

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-container">

        <div className="section-label">
          <span>05 / EDUCATION</span>
        </div>

        <h2 className="section-title">
          Academic <span>background.</span>
        </h2>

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

        <p className="education-description">
          Active member of university societies, developing
          communication, leadership, teamwork and organizational
          skills through various events and activities.
        </p>

      </div>
    </section>
  );
}

export default Education;
