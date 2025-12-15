import React from 'react';
import './Pages.css';

const Testimonials = () => {
  // Example testimonials (replace with real ones when available)
  const items = [
    { name: "Supervisor — FYP", text: "Reliable and quick learner. Delivered the MVP on time." },
    { name: "Project Mentor", text: "Strong fundamentals in React and backend design." },
    { name: "Classmate", text: "Great collaborator — communicates clearly and writes clean code." }
  ];

  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h2 className="title">Testimonials</h2>
          <p className="page-lead">Feedback from mentors, teammates and project supervisors.</p>
        </div>
      </div>

      <div className="grid">
        {items.map((t, i) => (
          <div key={i} className="card-lite testimonial">
            <p>"{t.text}"</p>
            <p style={{ marginTop: 10, fontWeight:700 }}>{t.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
