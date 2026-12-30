
import React from "react";
import "./../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        {/* Availability / Location */}
        <div className="hero-status hero-animate hero-delay-1">
          <span className="status-dot"></span>
          FRONTEND DEVELOPER · JODHPUR, INDIA
        </div>

        {/* Main Heading */}
        <h1 className="hero-title hero-animate hero-delay-2">
          Building digital
          <br className="hero-title-break" />
          experiences with
          <br className="hero-title-break" />
          <span>code & creativity.</span>
        </h1>

        {/* Introduction */}
        <p className="hero-description hero-animate hero-delay-3">
          I'm Ayush Solanki, a Frontend Developer with 2+ years of professional
          experience building production-ready web and mobile applications. I
          work with React.js, React Native, Next.js, and TypeScript, focusing on
          creating responsive user interfaces, reusable components, and scalable
          digital experiences.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions hero-animate hero-delay-4">
          <a href="#projects" className="hero-primary-btn">
            Explore My Work <span>↗</span>
          </a>

          <a
            href="mailto:ayushsolanki2002102@gmail.com"
            className="hero-secondary-btn"
          >
            Get In Touch
          </a>
        </div>

        {/* Technologies */}
        <div className="hero-tech hero-animate hero-delay-5">
          <span>React Native</span>
          <span>TypeScript</span>
          <span>React.js</span>
          <span>Next.js</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
