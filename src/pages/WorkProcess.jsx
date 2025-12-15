import React from 'react';
import './Pages.css';

const WorkProcess = () => {
  const steps = [
    { time: '1. Discover', desc: 'Understand client requirements, scope and goals.' },
    { time: '2. Plan', desc: 'Design architecture, wireframes and API contracts.' },
    { time: '3. Build', desc: 'Implement frontend in React and backend in .NET Web API.' },
    { time: '4. Test', desc: 'Unit testing, integration testing and bug fixes.' },
    { time: '5. Deploy', desc: 'Publish to Azure/IIS and monitor.' }
  ];

  return (
    <div className="page-container">
      <h2 className="title">Work Process</h2>
      <div className="timeline">
        {steps.map((s, i) => (
          <div className="timeline-item" key={i}>
            <div className="time">{s.time}</div>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkProcess;
