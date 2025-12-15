import React from 'react';
import './Certificate.css';
import { motion } from 'framer-motion';
import FrontendCert from '../assets/frontend1.jpg';
import BackendCert from '../assets/backend1.jpg';
import FullstackCert from '../assets/fullstack1.jpg';
import OtherCert from '../assets/other1.jpg';

const Certificates = () => {
  const certs = [
    { img: FrontendCert, title: 'Frontend' },
    { img: BackendCert, title: 'Backend' },
    { img: FullstackCert, title: 'Fullstack' },
    { img: OtherCert, title: 'Other' }
  ];

  return (
    <section className="certificates">
      <motion.h2 
        initial={{ y: -30, opacity: 0 }} 
        animate={{ y: 0, opacity: 1 }} 
        transition={{ duration: 0.8 }}
      >
        My Certificates
      </motion.h2>
      
      <div className="certificate-grid">
        {certs.map((cert, index) => (
          <motion.div 
            className="certificate-card"
            key={index}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            <img src={cert.img} alt={`${cert.title} Certificate`} />
            <p>{cert.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
