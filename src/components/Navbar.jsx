import React from "react";
import "./../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">

        {/* Portfolio Logo */}
        <a href="#" className="navbar-logo">
          ayush<span>.</span>
        </a>

        {/* Navigation Links */}
        <div className="navbar-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
        </div>

        {/* Contact Button */}
        <a href="#contact" className="navbar-contact">
          Let's Talk <span>↗</span>
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
