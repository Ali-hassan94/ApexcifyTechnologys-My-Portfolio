import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer"; // ✅ Import Footer

// --- Pages ---
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Skills from "./pages/Skills";
import Resume from "./pages/Resume";
import Certificates from "./pages/Certificates";
import FrontendCert from "./pages/CertificatesFrontend";
import BackendCert from "./pages/CertificatesBackend";
import FullstackCert from "./pages/CertificatesFullstack";
import OtherCert from "./pages/CertificatesOthers";

// --- Extra Pages ---
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import Testimonials from "./pages/Testimonials";
import Gallery from "./pages/Gallery";
import FAQs from "./pages/FAQs";
import Pricing from "./pages/Pricing";
import Achievements from "./pages/Achievements";
import WorkProcess from "./pages/WorkProcess";
import Resources from "./pages/Resources";

//aos aimation set up
import Aos from "aos";
import "aos/dist/aos.css";

function App() {
  useEffect(() => {
    Aos.init({
      duration: 1000,
      once: true,
      offset: 100,
    });
  }, []);
  // Refresh AOS on route change
  useEffect(() => {
    Aos.refresh();
  }, [location]);
  return (
    <Router>
      <Header />
      <main style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/certificates/frontend" element={<FrontendCert />} />
          <Route path="/certificates/backend" element={<BackendCert />} />
          <Route path="/certificates/fullstack" element={<FullstackCert />} />
          <Route path="/certificates/others" element={<OtherCert />} />

          {/* Additional Pages */}
          <Route path="/services" element={<Services />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/work-process" element={<WorkProcess />} />
          <Route path="/resources" element={<Resources />} />
        </Routes>
      </main>
      <Footer /> {/* ✅ Always visible at the bottom */}
    </Router>
  );
}

export default App;
