
import React from "react";
import Reveal from "../components/Reveal";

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

        <Reveal>
          <div className="section-label">
            <span>03 / SKILLS</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="section-title">
            My technical <span>toolkit.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="section-intro">
            Technologies and tools I use to build,
            maintain and deliver digital products.
          </p>
        </Reveal>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal delay={index * 120} key={group.title}>
              <div className="skill-card">
                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={600}>
          <div className="languages">
            <span>Languages:</span>
            English · Hindi
          </div>
        </Reveal>

      </div>
    </section>
  );
}

export default Skills;
