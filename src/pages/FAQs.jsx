import React from 'react';
import './Pages.css';

const FAQs = () => {
  const faqs = [
    { q: "Are you available for internships?", a: "Yes — actively looking for frontend/backend internships." },
    { q: "What tech stack do you use?", a: "ReactJS on frontend and C# .NET Web API on backend. SQL Server for DB." },
    { q: "Do you deploy apps?", a: "Yes — I have experience deploying to Azure and configuring IIS." },
  ];

  return (
    <div className="page-container">
      <h2 className="title">FAQs</h2>
      <div className="timeline">
        {faqs.map((f, i) => (
          <div key={i} className="timeline-item">
            <div className="time">{f.q}</div>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
