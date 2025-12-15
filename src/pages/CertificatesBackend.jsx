import React from 'react';
import './Certificate.css';
import BackendCert from '../assets/backend1.jpg'; // Example image

const CertificatesBackend = () => {
  return (
    <section className="certificates">
      <h2>Backend Certificates</h2>
      <div className="certificate-gallery">
        <img src={BackendCert} alt="Backend Certificate" />
      </div>
    </section>
  );
};

export default CertificatesBackend;
