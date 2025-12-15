import React from "react";
import "./Home.css";
import profileImg from "../assets/profile.jpg";
import { Link } from "react-router-dom";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  return (
    <>
      {/* Intro Section */}
      <section className="home" id="home">
        <div className="intro">
          <h1 className="hd" style={{ display: "flex", gap: "0.2rem" }}>
            <span style={{ color: "red" }}>
              <Typewriter
                words={["Hi, "]}
                loop={false}
                cursor={false}
                typeSpeed={70}
              />
            </span>
            <span style={{ color: "green" }}>
              <Typewriter
                words={["I'm Malik "]}
                loop={false}
                cursor={false}
                typeSpeed={70}
              />
            </span>
            <span style={{ color: "blue" }}>
              <Typewriter
                words={["Ali Hassan"]}
                loop={false}
                cursor={true}
                typeSpeed={70}
              />
            </span>
          </h1>

          <h2 data-aos="flip-left">
            Frontend Developer | React.js | .NET API | SSMS
          </h2>
          <p>
            Passionate about building responsive, user-friendly web
            applications. Skilled in React.js, JavaScript, HTML, CSS, and
            currently learning backend technologies like C# .NET and Web APIs.
            Dedicated to crafting efficient and scalable solutions for
            real-world problems.
          </p>

          <div className="buttons">
            <Link to="/projects" className="btn">
              View Projects
            </Link>
            <a
              href="https://www.linkedin.com/in/alihassan949494/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn outline"
            >
              LinkedIn Profile
            </a>
          </div>
        </div>

        <div className="image-container">
          <img
            src="myimggimni.png"
            // src={profileImg}
            alt="Malik Ali Hassan"
            className="profile-img pt-1 ]"
          />
        </div>
      </section>

      {/* Explore More Section */}
      <section className="features">
        <h2 className="section-title">Explore More</h2>
        <div className="card-container">
          <div data-aos="zoom-in" className="feature-card">
            <h3>Projects</h3>
            <p>Explore my latest frontend and full-stack web projects.</p>
            <Link to="/projects" className="card-btn">
              View
            </Link>
          </div>

          <div className="feature-card">
            <h3>Skills</h3>
            <p>
              React.js, JavaScript, .NET API, C#, HTML, CSS, SQL Server (SSMS)
            </p>
            <Link to="/skills" className="card-btn">
              View
            </Link>
          </div>

          <div className="feature-card">
            <h3>About Me</h3>
            <p>Learn more about my background, goals, and experience.</p>
            <Link to="/about" className="card-btn">
              View
            </Link>
          </div>

          <div className="feature-card">
            <h3>Contact</h3>
            <p>Let’s collaborate or discuss your next web project.</p>
            <Link to="/contact" className="card-btn">
              View
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
