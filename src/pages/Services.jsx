import React from 'react';
import './Pages.css';

const Services = () => {
  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h2 className="title">Services — ReactJS & .NET Web API</h2>
          <p className="page-lead">BSSE graduate offering frontend and backend services optimized for performance and maintainability.</p>
        </div>
      </div>

      <div className="grid">
        <div className="card-lite">
          <h4>Frontend Development</h4>
          <p className="muted">Modern, responsive UI using React, hooks, functional components, and component-driven design.</p>
          <ul className="clean-list">
            <li>React + React Router</li>
            <li>Responsive layouts (CSS, Flexbox, Grid, Bootstrap)</li>
            <li>State management (useState, Context API)</li>
          </ul>
        </div>

        <div className="card-lite">
          <h4>Backend & APIs</h4>
          <p className="muted">C# .NET Web API with clean, RESTful endpoints, authentication and SQL Server integration.</p>
          <ul className="clean-list">
            <li>ASP.NET Web API (Controllers, routing, DTOs)</li>
            <li>JWT/Auth, input validation</li>
            <li>SQL Server + Entity Framework / Dapper</li>
          </ul>
        </div>

        <div className="card-lite">
          <h4>Full-stack Projects</h4>
          <p className="muted">Ship full projects from prototype to deployment.</p>
          <ul className="clean-list">
            <li>Project scaffolding & architecture</li>
            <li>Deployment to Azure / IIS</li>
            <li>CI basics (Git + simple build steps)</li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <a className="btn-primary-cta" href="/contact">Hire / Internship Enquiry</a>
      </div>
    </div>
  );
};

export default Services;
