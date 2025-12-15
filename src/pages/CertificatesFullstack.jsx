import React from 'react';
import './Certificate.css';
import FullstackCert from '../assets/fullstack1.jpg'; // Example image

const CertificatesFullstack = () => {
  return (
    <section className="certificates">
      <h2>Full Stack Certificates</h2>
      <div className="certificate-gallery">
        <img src={FullstackCert} alt="Full Stack Certificate" />
      </div>
    </section>
  );
};

export default CertificatesFullstack;
