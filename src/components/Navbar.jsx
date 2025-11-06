import { useState } from "react";
import { Link } from "react-router-dom";
import { BiMenu, BiX } from "react-icons/bi";
import logo from "../assets/logo.svg";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Business Model', path: '/business-model' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <img src={logo} alt="C0mrades Logo" className="logo" />
            <span className="logo-text">C0mrades</span>
          </Link>
        </div>

        <div className="nav-section">
          <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
            {navLinks.map((link, index) => (
              <li key={index} className="nav-item">
                <Link 
                  to={link.path} 
                  className="nav-link" 
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className={`menu-icon ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
            {isOpen ? <BiX size={24} /> : <BiMenu size={24} />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
