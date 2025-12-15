import React from "react";
import "./Skill.css";

const Skills = () => {
  const skills = [
    "HTML / CSS",
    "JavaScript / TypeScript",
    "ReactJS/Vite",

    "C# / .NET API",
    "SQL / SSMS",
    "Git & GitHub",
    "Responsive Design",
    "Bootstrap",
    "TailwindCss",
  ];

  return (
    <section className="skills-section">
      <h1 className="skills-title">💻 My Technical Skills</h1>
      <p className="skills-subtitle">
        I focus on building efficient, responsive, and modern web applications
        using the latest frontend and backend technologies.
      </p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span className="skill-icon">⚙️</span>
            <h3>{skill}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
