import React from "react";
import "../styles/About.css";
import Footer from "../components/Footer";
import { FaGraduationCap, FaBolt, FaLaptopCode, FaLeaf, FaRocket } from "react-icons/fa";

const About = () => {
  return (
    <>
      <section className="about-section">
        <div className="about-container">
          {/* Profile Image */}
          <div className="about-image">
            <img src="/images/shr1.jpg" alt="Sherinah" />
          </div>

          {/* About Content */}
          <div className="about-content">
            <h2>
              Hello, I'm <span className="highlight">Sherinah 👋</span>
            </h2>
            <p>
              I'm a passionate <strong>Computer Science student</strong> and a proud{" "}
              <strong>woman in tech</strong>, currently learning web development. 
              I love building interactive, responsive websites and I'm always 
              exploring new tools and frameworks.
            </p>

            {/* Education */}
            <h3><FaGraduationCap className="icon" /> Education</h3>
            <p>
              O-Level at <strong>St. Teresa Girls' College Calcutta</strong> (2020),  
              A-Level at <strong>Namirembe Hillside High School</strong> (2023).
            </p>
            <p>
              Currently pursuing a <strong>Diploma in Computer Science</strong> at{" "}
              <strong>WITU</strong>, where I build web development & programming projects.
            </p>

            {/* Experience */}
            <h3><FaBolt className="icon" /> Experience</h3>
            <ul>
              <li>Built a <strong>Book Management System</strong> & an <strong>E-commerce API</strong>.</li>
              <li>Completed <strong>#30DaysOfCoding</strong>, creating my portfolio step by step.</li>
              <li>Improved skills in animations, responsive design & coding best practices.</li>
            </ul>

           
            {/* Hobbies */}
            <h3><FaLeaf className="icon" /> Hobbies & Interests</h3>
            <p>
              Reading tech blogs, exploring AI tools, hackathons, and knowledge sharing.  
              I also enjoy family time and creative design ideas.
            </p>

            {/* Career Goals */}
            <h3><FaRocket className="icon" /> Career Goals</h3>
            <p>
              My dream is to become a <strong>Full-Stack Developer</strong> and later a{" "}
              <strong>Software Engineer</strong>.  
              I want to solve real-world problems in Africa, especially in{" "}
              <strong>education</strong> and <strong>agriculture</strong>, and inspire more women in tech.
            </p>

            {/* Call to Actions */}
            <div className="about-buttons">
              <a href="/projects" className="btn-about">View My Projects</a>
              <a href="/cv.pdf" className="btn-outline" target="_blank" rel="noopener noreferrer">Download CV</a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
