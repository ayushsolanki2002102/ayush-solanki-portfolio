import React from "react";

const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      "JavaScript",
      "TypeScript",
      "Swift",
      "Java",
      "C++",
      "HTML",
      "CSS"
    ]
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      "React Native",
      "React.js",
      "Next.js",
      "Expo",
      "Tailwind CSS"
    ]
  },
  {
    title: "Databases",
    skills: [
      "SQLite",
      "MongoDB",
      "Firebase Firestore",
      "Firebase Realtime Database"
    ]
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Postman",
      "Swagger",
      "Figma",
      "Jira",
      "SonarQube",
      "EAS",
      "GitHub Actions",
      "CI/CD"
    ]
  },
  {
    title: "Development Expertise",
    skills: [
      "REST API Integration",
      "Push Notifications",
      "Deep Linking",
      "Authentication",
      "Cross-platform Development",
      "Release Management"
    ]
  }
];

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-container">

        <div className="section-label">
          <span>03 / SKILLS</span>
        </div>

        <h2 className="section-title">
          My technical <span>toolkit.</span>
        </h2>

        <p className="section-intro">
          Technologies and tools I use to build,
          maintain and deliver digital products.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div className="skill-card" key={group.title}>

              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>

            </div>
          ))}
        </div>

        <div className="languages">
          <span>Languages:</span>
          English · Hindi
        </div>

      </div>
    </section>
  );
}

export default Skills;
