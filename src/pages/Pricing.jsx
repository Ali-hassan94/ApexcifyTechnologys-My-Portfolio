import React from 'react';
import './Pages.css';

const Pricing = () => {
  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h2 className="title">Pricing / Packages</h2>
          <p className="page-lead">Example packages (custom quotes available for internships/long-term work)</p>
        </div>
      </div>

      <div className="grid">
        <div className="card-lite">
          <h4>Starter</h4>
          <p className="muted">Small websites, landing pages</p>
          <div className="kpi">$150 - $400</div>
        </div>

        <div className="card-lite">
          <h4>Standard</h4>
          <p className="muted">Multi-page apps, small APIs</p>
          <div className="kpi">$500 - $1200</div>
        </div>

        <div className="card-lite">
          <h4>Full-stack</h4>
          <p className="muted">Complete applications with backend & DB</p>
          <div className="kpi">$1500+</div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
