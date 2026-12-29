
import React from "react";
import "./../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="about">

      <div className="hero-container">

        {/* Availability / Location */}
        <div className="hero-status">
          <span className="status-dot"></span>
          SOFTWARE DEVELOPER · JODHPUR, INDIA
        </div>

        {/* Main Heading */}
        <h1 className="hero-title">
          Building digital
          <br />
          experiences with
          <br />
          <span>code & creativity.</span>
        </h1>

        {/* Introduction */}
        <p className="hero-description">
          Hey, I'm Ayush Solanki. A Software Developer
          with 2+ years of experience building production-grade
          mobile applications using React Native and TypeScript.
          I enjoy creating scalable solutions, reusable components,
          and meaningful digital experiences.
        </p>

        {/* Action Buttons */}
        <div className="hero-actions">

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
        <div className="hero-tech">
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
