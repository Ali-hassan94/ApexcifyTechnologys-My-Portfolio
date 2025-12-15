import React from 'react';
import './Certificate.css';
import OtherCert from '../assets/other1.jpg'; // Example image

const CertificatesOthers = () => {
  return (
    <section className="certificates">
      <h2>Other Certificates</h2>
      <div className="certificate-gallery">
        <img src={OtherCert} alt="Other Certificate" />
      </div>
    </section>
  );
};

export default CertificatesOthers;
