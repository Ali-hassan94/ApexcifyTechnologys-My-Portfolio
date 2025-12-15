// src/pages/Resume.js
import React from 'react';
import './Resume.css';

const Resume = () => {
  return (
    <div className="resume-container">
      <h1 className="resume-title">My Resume</h1>

      {/* Download Button */}
      <a
        href="/Ali_Hassan_Resume.pdf"
        download="MalikAliHassan_Resume.pdf"
        className="resume-download-btn"
      >
        ⬇ Download Resume
      </a>

      {/* Embedded Resume */}
      <div className="resume-viewer">
        <iframe
          src="/Ali_Hassan_Resume.pdf"
          title="Resume"
          className="resume-iframe"
        />
      </div>
    </div>
  );
};

export default Resume;
