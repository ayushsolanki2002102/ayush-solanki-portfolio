
import React from "react";

function ProjectCard({ number, title, description, highlights, technologies }) {
  return (
    <article className="project-card">

      <div className="project-number">
        {number}
      </div>

      <h3>{title}</h3>

      <p className="project-description">
        {description}
      </p>

      <ul className="project-highlights">
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <div className="project-tags">
        {technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>

    </article>
  );
}

export default ProjectCard;
