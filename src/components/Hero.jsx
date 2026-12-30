
import React from "react";
import "./../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">

        {/* Availability / Location */}
        <div className="hero-status hero-animate hero-delay-1">
          <span className="status-dot"></span>
          SOFTWARE DEVELOPER · JODHPUR, INDIA
        </div>

        {/* Main Heading */}
        <h1 className="hero-title hero-animate hero-delay-2">
          Building digital
          <br />
          experiences with
          <br />
          <span>code & creativity.</span>
        </h1>

        {/* Introduction */}
        <p className="hero-description hero-animate hero-delay-3">
          Hey, I'm Ayush Solanki. A Software Developer
          with 2+ years of experience building production-grade
          mobile applications using React Native and TypeScript.
          I enjoy creating scalable solutions, reusable components,
          and meaningful digital experiences.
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
