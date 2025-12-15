// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import "./Header.css";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showCertMenu, setShowCertMenu] = useState(false); // 👈 for certificate menu

//   return (
//     <header className="header">
//       <img className="logo-img" src="s1.png" alt="Logo" />

//       {/* Hamburger Menu */}
//       <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//       </div>

//       <nav className={menuOpen ? "nav active" : "nav"}>
//         <ul>
//           <li>
//             <NavLink
//               to="/"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Home
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/about"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               About
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/projects"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Projects
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/contact"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Contact
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/skills"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Skills
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/resume"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Resume
//             </NavLink>
//           </li>

//           {/* Certificates Dropdown */}
//           <li className="dropdown">
//             <button
//               className="nav-link dropdown-btn"
//               onClick={() => setShowCertMenu(!showCertMenu)} // 👈 toggle dropdown
//             >
//               Certificates ▾
//             </button>

//             {showCertMenu && ( // 👈 show only when clicked
//               <ul className="dropdown-menu">
//                 <li>
//                   <NavLink
//                     to="/certificates/frontend"
//                     className="dropdown-link"
//                     onClick={() => {
//                       setMenuOpen(false);
//                       setShowCertMenu(false);
//                     }}
//                   >
//                     Frontend
//                   </NavLink>
//                 </li>
//                 <li>
//                   <NavLink
//                     to="/certificates/backend"
//                     className="dropdown-link"
//                     onClick={() => {
//                       setMenuOpen(false);
//                       setShowCertMenu(false);
//                     }}
//                   >
//                     Backend
//                   </NavLink>
//                 </li>
//                 <li>
//                   <NavLink
//                     to="/certificates/fullstack"
//                     className="dropdown-link"
//                     onClick={() => {
//                       setMenuOpen(false);
//                       setShowCertMenu(false);
//                     }}
//                   >
//                     Full Stack
//                   </NavLink>
//                 </li>
//                 <li>
//                   <NavLink
//                     to="/certificates/others"
//                     className="dropdown-link"
//                     onClick={() => {
//                       setMenuOpen(false);
//                       setShowCertMenu(false);
//                     }}
//                   >
//                     Others
//                   </NavLink>
//                 </li>
//               </ul>
//             )}
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

// import React, { useState, useEffect } from "react";
// import { NavLink } from "react-router-dom";
// import "./Header.css";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [showCertMenu, setShowCertMenu] = useState(false);

//   // ✅ Auto-close certificate dropdown when window resizes to desktop
//   useEffect(() => {
//     const handleResize = () => {
//       if (window.innerWidth > 768) {
//         setShowCertMenu(false);
//       }
//     };
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   return (
//     <header className="header">
//       <img className="logo-img" src="s1.png" alt="Logo" />

//       {/* Hamburger Menu */}
//       <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//         <span className={menuOpen ? "bar open" : "bar"}></span>
//       </div>

//       <nav className={menuOpen ? "nav active" : "nav"}>
//         <ul>
//           <li>
//             <NavLink
//               to="/"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Home
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/about"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               About
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/projects"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Projects
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/contact"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Contact
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/skills"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Skills
//             </NavLink>
//           </li>
//           <li>
//             <NavLink
//               to="/resume"
//               className="nav-link"
//               onClick={() => setMenuOpen(false)}
//             >
//               Resume
//             </NavLink>
//           </li>

//           {/* Certificates Dropdown */}
//           <li className="dropdown">
//             <button
//               className="nav-link dropdown-btn"
//               onClick={() => setShowCertMenu(!showCertMenu)}
//             >
//               Certificates ▾
//             </button>

//             <ul className={`dropdown-menu ${showCertMenu ? "show" : ""}`}>
//               <li>
//                 <NavLink
//                   to="/certificates/frontend"
//                   className="dropdown-link"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     setShowCertMenu(false);
//                   }}
//                 >
//                   Frontend
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/certificates/backend"
//                   className="dropdown-link"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     setShowCertMenu(false);
//                   }}
//                 >
//                   Backend
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/certificates/fullstack"
//                   className="dropdown-link"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     setShowCertMenu(false);
//                   }}
//                 >
//                   Full Stack
//                 </NavLink>
//               </li>
//               <li>
//                 <NavLink
//                   to="/certificates/others"
//                   className="dropdown-link"
//                   onClick={() => {
//                     setMenuOpen(false);
//                     setShowCertMenu(false);
//                   }}
//                 >
//                   Others
//                 </NavLink>
//               </li>
//             </ul>
//           </li>
//         </ul>
//       </nav>
//     </header>
//   );
// };

// export default Header;

//3
import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCertMenu, setShowCertMenu] = useState(false);

  // ✅ Close certificates when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setShowCertMenu(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ Stop background scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <header className="header">
      <img className="logo-img" src="s1.png" alt="Logo" />

      {/* Hamburger Menu */}
      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
      </div>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <ul>
          <li>
            <NavLink
              to="/"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/about"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/projects"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/contact"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/skills"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/resume"
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              Resume
            </NavLink>
          </li>

          {/* ✅ Certificates Dropdown */}
          <li className="dropdown">
            <button
              className="nav-link dropdown-btn"
              onClick={() => setShowCertMenu(!showCertMenu)}
            >
              Certificates {showCertMenu ? "▴" : "▾"}
            </button>

            <ul className={`dropdown-menu ${showCertMenu ? "show" : ""}`}>
              <li>
                <NavLink
                  to="/certificates/frontend"
                  className="dropdown-link"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowCertMenu(false);
                  }}
                >
                  Frontend
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/certificates/backend"
                  className="dropdown-link"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowCertMenu(false);
                  }}
                >
                  Backend
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/certificates/fullstack"
                  className="dropdown-link"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowCertMenu(false);
                  }}
                >
                  Full Stack
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/certificates/others"
                  className="dropdown-link"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowCertMenu(false);
                  }}
                >
                  Others
                </NavLink>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
