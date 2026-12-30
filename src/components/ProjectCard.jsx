
import React from "react";

function ProjectCard({
  number,
  title,
  description,
  highlights = [],
  technologies = []
}) {
  return (
    <article className="project-card">

      <div className="project-number" aria-label={`Project ${number}`}>
        {number}
      </div>

      <h3>{title}</h3>

      <p className="project-description">
        {description}
      </p>

      {highlights.length > 0 && (
        <ul className="project-highlights">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {technologies.length > 0 && (
        <div className="project-tags" aria-label="Technologies used">
          {technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      )}

    </article>
  );
}

export default ProjectCard;
