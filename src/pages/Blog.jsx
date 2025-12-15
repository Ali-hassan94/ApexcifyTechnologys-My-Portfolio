import React from 'react';
import './Pages.css';

const Blog = () => {
  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h2 className="title">Blog — Notes & Tutorials</h2>
          <p className="page-lead">Short posts about React patterns, using .NET Web API, and internship tips.</p>
        </div>
      </div>

      <div className="grid">
        <article className="card-lite">
          <h5>How to structure a React + .NET project</h5>
          <p className="muted">Folder layout, dev vs prod settings, API contracts and a sample workflow.</p>
          <a className="btn-primary-cta" href="/blog">Read</a>
        </article>

        <article className="card-lite">
          <h5>Preparing for internship interviews</h5>
          <p className="muted">Resume tips, common front-end questions, and small projects to show.</p>
          <a className="btn-primary-cta" href="/blog">Read</a>
        </article>

        <article className="card-lite">
          <h5>Consuming .NET APIs from React</h5>
          <p className="muted">Fetch best practices, CORS, and error handling examples.</p>
          <a className="btn-primary-cta" href="/blog">Read</a>
        </article>
      </div>
    </div>
  );
};

export default Blog;
