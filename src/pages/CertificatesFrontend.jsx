import React from 'react';
import './Certificate.css';
import FrontendCert from '../assets/frontend1.jpg'; // Example image

const CertificatesFrontend = () => {
  return (
    <section className="certificates">
      <h2>Frontend Certificates</h2>
      <div className="certificate-gallery">
        <img src={FrontendCert} alt="Frontend Certificate" />
        {/* Aur images yahan add karte jao */}
      </div>
    </section>
  );
};

export default CertificatesFrontend;
