import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css"; 


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo / About */}
        <div className="footer-section about">
          <h2 className="logo">Sherry</h2>
          <p>
            Passionate Computer Science student & aspiring Web Developer. 
            Creating user-friendly, accessible, and beautiful digital experiences.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/projects">Projects</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section contact">
          <h3>Contact</h3>
          <p>Email: arindasherinah1@gmail.com</p>
          <p>Phone: +256 770 381 164</p>
          <p>Kampala, Uganda</p>
        </div>

        {/* Social Links */}
        <div className="footer-section social">
          <h3>Follow Me</h3>
          <div className="social-icons">
            <a href="https://twitter.com/Arinda_Sherry" target="_blank" rel="noopener noreferrer"><i className="fab fa-twitter"></i></a>
            <a href="https://linkedin.com/in/arinda-sherinah" target="_blank" rel="noopener noreferrer"><i className="fab fa-linkedin"></i></a>
            <a href="https://facebook.com/arinda.sherinah" target="_blank" rel="noopener noreferrer"><i className="fab fa-facebook"></i></a>
            <a href="https://snapchat.com/add/Sherry" target="_blank" rel="noopener noreferrer"><i className="fab fa-snapchat"></i></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Arinda Sherinah | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
