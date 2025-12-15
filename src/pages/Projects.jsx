import React, { useState, useEffect } from "react";
import "./Projects.css";

const Projects = () => {
  const [projects, setProjects] = useState([]);

  // ✅ Your real projects (fallback if backend is off)
  const fallbackProjects = [
    {
      id: 1,
      name: "Emergency Response Navigation System (AI)",
      description:
        "Final Year Project — AI-based system to help users find the nearest hospitals in emergencies. Built using HTML, CSS, JS, Bootstrap (Frontend) and C# .NET Web API (Backend).",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap", "C#", ".NET API"],
    },
    {
      id: 2,
      name: "Clinic Management System",
      description:
        "Clinic website built with React.js and TailwindCSS. Features doctor listing, appointments, and responsive design for hospitals and patients.",
      tags: ["React", "TailwindCSS", "Frontend"],
    },
    {
      id: 3,
      name: "E-Commerce Platform",
      description:
        "Modern e-commerce store built with React.js — includes product browsing, search, and add-to-cart functionality.",
      tags: ["React", "JavaScript", "API Integration"],
    },
    {
      id: 4,
      name: "Portfolio Website",
      description:
        "Personal portfolio website showcasing projects, skills, resume, and contact information. Built with React.js and CSS.",
      tags: ["React", "CSS", "Responsive Design"],
    },
    {
      id: 5,
      name: "AI Chat Tool (Gemini Integration)",
      description:
        "An AI chat system built using Gemini API for smart conversation and project assistance, integrated into web applications.",
      tags: ["React", "AI API", "Integration"],
    },
    {
      id: 6,
      name: "Shopify Online Sales System",
      description:
        "Frontend sales platform inspired by Shopify. Users can view, filter, and purchase products using an attractive UI.",
      tags: ["React", "TailwindCSS", "Ecommerce"],
    },
    {
      id: 7,
      name: "Lost-Found-Trick",
      description:
        "User can find easily products and upload found product easily.",
      tags: ["React Vite", "TailwindCSS", "Js", "Api"],
    },
  ];

  // ✅ Load projects (backend → fallback)
  useEffect(() => {
    fetch("https://localhost:5001/api/projects")
      .then(res => {
        if (!res.ok) throw new Error("Backend not available");
        return res.json();
      })
      .then(data => setProjects(data.length > 0 ? data : fallbackProjects))
      .catch(() => setProjects(fallbackProjects));
  }, []);

  return (
    <section className="projects-section">
      <h1
        class="projects-title"
        className="text-5xl font-bold text-red-400"
        data-aos="zoom-in"
      >
        {" "}
        My Projects
      </h1>
      <p className="projects-subtitle mt-11">
        These are some of the professional and academic projects I’ve worked on
        — combining creativity, logic, and modern web technologies.
      </p>

      <div data-aos="fade-up" className="projects-grid mt-22">
        {projects.map(proj => (
          <div className="project-card " key={proj.id}>
            <div className="project-content">
              <h2>{proj.name}</h2>
              <p>{proj.description}</p>
              <div className="tags">
                {proj.tags?.map((tag, index) => (
                  <span key={index} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
