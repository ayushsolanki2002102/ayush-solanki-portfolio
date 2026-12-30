
import React from "react";
import ProjectCard from "../components/ProjectCard";
import Reveal from "../components/Reveal";

const projects = [
  {
    number: "01",
    title: "Customer Engagement & Loyalty Platform",
    description:
      "A cross-platform mobile application built to support customer engagement, notifications and personalized user journeys.",

    highlights: [
      "Built application features and reusable components using React Native and TypeScript.",
      "Integrated Airship push notifications with token management and custom Android notification layouts.",
      "Developed deep linking flows for navigating from notifications and external links.",
      "Managed weekly production releases for 7+ months, including validation and post-release monitoring."
    ],

    technologies: [
      "React Native",
      "TypeScript",
      "Airship",
      "Firebase",
      "REST APIs",
      "Deep Linking",
      "EAS"
    ]
  },

  {
    number: "02",
    title: "Lottery & Rewards Platform",
    description:
      "A mobile rewards platform featuring identity verification, customer support and interactive engagement experiences.",

    highlights: [
      "Led the POC and implementation of Aadhaar-based KYC using Cashfree and DigiLocker.",
      "Designed and implemented a Support Ticket module with ticket creation, status management and FAQ integration.",
      "Developed spin wheel, scratch cards, rewards, coupons and referral journeys.",
      "Implemented multilingual support for English, Hindi and Marathi.",
      "Resolved Android and iOS UI issues, including keyboard overlap and reward-list performance."
    ],

    technologies: [
      "React Native",
      "TypeScript",
      "Cashfree",
      "DigiLocker",
      "REST APIs",
      "Deep Linking",
      "Git"
    ]
  }
];

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-container">

        <Reveal>
          <div className="section-label">
            <span>04 / SELECTED WORK</span>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="section-title">
            Projects I've <span>worked on.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="section-intro">
            A look at some of the products and features
            I've contributed to during my development journey.
          </p>
        </Reveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal delay={index * 180} key={project.number}>
              <ProjectCard {...project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <p className="project-note">
            Some project details are intentionally kept high-level
            due to professional confidentiality.
          </p>
        </Reveal>

      </div>
    </section>
  );
}

export default Projects;
