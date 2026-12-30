
import Reveal from "../components/Reveal";
import "./../styles/Journey.css";

// Replace these filenames with your actual image filenames.
import geekyantsKit from "../assets/journey/geekyants/welcome-kit.jpeg";
import geekyantsPhoto from "../assets/journey/geekyants/geekyants-photo.jpeg";

import chitkaraPhoto1 from "../assets/journey/chitkara/college-photo-1.jpeg";
import chitkaraPhoto2 from "../assets/journey/chitkara/college-photo-2.jpeg";
import chitkaraPortrait from "../assets/journey/chitkara/college-portrait.jpeg";

function Journey() {
  return (
    <section className="journey-section" id="journey">
      <div className="journey-container">

        <Reveal>
          <span className="section-label">PERSONAL MILESTONES</span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="section-title">
            Beyond the <span>Code.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="journey-intro">
            A collection of moments, milestones, and memories
            that shaped my journey.
          </p>
        </Reveal>

        {/* GeekyAnts */}
        <div className="journey-group">
          <Reveal>
            <div className="journey-heading">
              <div>
                <span className="journey-number">01 / PROFESSIONAL JOURNEY</span>
                <h3>GeekyAnts</h3>
                <p>My first professional chapter · 2024–2026</p>
              </div>
            </div>
          </Reveal>

          <div className="journey-geekyants-grid">
            <Reveal delay={100}>
              <div className="journey-image-card">
                <img src={geekyantsKit} alt="GeekyAnts welcome kit" />
                <span>Where it all began.</span>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="journey-image-card">
                <img src={geekyantsPhoto} alt="Ayush at GeekyAnts" />
                <span>A milestone worth remembering.</span>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Chitkara University */}
        <div className="journey-group">
          <Reveal>
            <div className="journey-heading">
              <div>
                <span className="journey-number">02 / COLLEGE MEMORIES</span>
                <h3>Chitkara University</h3>
                <p>BE Computer Science · 2021–2025</p>
              </div>
            </div>
          </Reveal>

          <div className="journey-chitkara-grid">
            <Reveal delay={100}>
              <div className="journey-image-card">
                <img src={chitkaraPhoto1} alt="Chitkara University memory" />
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="journey-image-card">
                <img src={chitkaraPhoto2} alt="Chitkara University memory" />
              </div>
            </Reveal>

            <Reveal delay={300}>
              <div className="journey-image-card journey-featured">
                <img src={chitkaraPortrait} alt="Ayush at Chitkara University" />
                <span>A memory I'll always carry.</span>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Journey;
