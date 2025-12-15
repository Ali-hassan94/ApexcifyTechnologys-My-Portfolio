import React from "react";
import "./Footer.css";
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* --- Left Section --- */}
        <div className="footer-about">
          <h2>Malik Ali</h2>
          <p>
            Frontend Developer skilled in React.js, JavaScript, and C# (.NET
            API). Passionate about building modern, responsive, and user-focused
            web experiences.
          </p>
        </div>

        {/* --- Middle Section --- */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/about">About</a>
            </li>
            <li>
              <a href="/projects">Projects</a>
            </li>
            <li>
              <a href="/skills">Skills</a>
            </li>
            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* --- Right Section --- */}
        <div className="footer-contact">
          <h3>Connect</h3>
          <ul>
            <li>
              <FaLinkedin />{" "}
              <a
                href="https://www.linkedin.com/in/alihassan949494/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <FaGithub />{" "}
              <a
                href="https://github.com/Malik-Ali-hassan"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <FaEnvelope />{" "}
              <a href="mailto:alihassan@example.com">
                alialihassan949494@gmail.com
              </a>
            </li>
            <li>
              <FaPhone /> +92 310 3029594
            </li>
            <li>
              {" "}
              <FaPhone /> +92 3277397364
            </li>
            <li>
              {" "}
              <FaPhone /> +92 3414162794
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Malik Ali. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
