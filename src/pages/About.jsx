import React from "react";
import "./About.css";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaDatabase,
  FaGitAlt,
} from "react-icons/fa";
import { SiDotnet } from "react-icons/si";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="section-title">About Me</h2>
        <p className="about-text">
          Hi! I'm <strong>Malik Ali Hassan</strong>, a passionate{" "}
          <span className="highlight">Full Stack Developer</span>. I love
          creating professional and dynamic web applications using modern
          technologies like
          <span className="highlight"> ReactJS</span> and{" "}
          <span className="highlight">.NET</span>.
        </p>

        <p className="about-text">
          I specialize in building <strong>responsive</strong>,{" "}
          <strong>user-friendly</strong> frontends and powerful backends with
          secure APIs. I’m always learning and improving to deliver
          <em> better software solutions</em>.
        </p>

        <h3 className="skills-title"> Skills</h3>
        <div className="skills-grid">
          <div className="skill">
            <FaReact /> ReactJS
          </div>
          <div className="skill">
            <FaHtml5 /> HTML
          </div>
          <div className="skill">
            <FaCss3Alt /> CSS
          </div>
          <div className="skill">
            <FaBootstrap /> Bootstrap
          </div>
          <div className="skill">
            <SiDotnet /> .NET Web API
          </div>
          <div className="skill">
            <FaDatabase /> SQL
          </div>
          <div className="skill">
            <FaGitAlt /> Git
          </div>
        </div>

        <p className="resume-link">
          📃{" "}
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Download My Resume
          </a>
        </p>
      </div>
    </section>
  );
};

export default About;
