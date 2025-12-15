import React from 'react';
import './Pages.css';

const Gallery = () => {
  // Use your project screenshots in /src/assets and replace names
  const images = [
    '/assets/project1.jpg',
    '/assets/project2.jpg',
    '/assets/project3.jpg',
    '/assets/project4.jpg'
  ];

  return (
    <div className="page-container">
      <div className="page-hero">
        <div>
          <h2 className="title">Gallery — Project Screenshots</h2>
          <p className="page-lead">Snapshots and certificates from my projects and coursework.</p>
        </div>
      </div>

      <div className="grid">
        {images.map((src, i) => (
          <div key={i} className="card-lite" style={{padding:8}}>
            <img src={src} alt={`project-${i}`} style={{ width:'100%', borderRadius:8 }} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
