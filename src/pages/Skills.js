import React from "react";
import "../styles/Skills.css";
import Footer from "../components/Footer";
import { FaLaptopCode, FaTools, FaDatabase, FaCodeBranch, FaPalette } from "react-icons/fa";

const Skills = () => {
  return (
    <>
      <section className="skills-section">
        <div className="skills-container">
          <h1>My Skills</h1>
          <p className="skills-intro">
            Here’s a quick look at the technical and creative skills I’ve developed 
            through learning, practice, and real-world projects.
          </p>

          <div className="skills-grid">
            <div className="skill-card">
              <FaLaptopCode className="skill-icon" />
              <h3>Frontend Development</h3>
              <p>
                HTML, CSS, and JavaScript — building responsive, accessible, and visually appealing interfaces.
              </p>
              <div className="skill-progress"><span style={{ width: "90%" }}></span></div>
            </div>

            <div className="skill-card">
              <FaDatabase className="skill-icon" />
              <h3>Backend & Databases</h3>
              <p>
                Familiar with Python (Flask) and MySQL for API development and database management.
              </p>
              <div className="skill-progress"><span style={{ width: "70%" }}></span></div>
            </div>

            <div className="skill-card">
              <FaTools className="skill-icon" />
              <h3>Version Control</h3>
              <p>
                Git and GitHub for collaboration, code tracking, and project versioning.
              </p>
              <div className="skill-progress"><span style={{ width: "80%" }}></span></div>
            </div>

            <div className="skill-card">
              <FaPalette className="skill-icon" />
              <h3>UI/UX Design</h3>
              <p>
                Understanding user needs, layout balance, and clean visual design principles.
              </p>
              <div className="skill-progress"><span style={{ width: "65%" }}></span></div>
            </div>

            <div className="skill-card">
              <FaCodeBranch className="skill-icon" />
              <h3>Continuous Learning</h3>
              <p>
                Constantly improving coding practices and exploring frameworks like React.
              </p>
              <div className="skill-progress"><span style={{ width: "85%" }}></span></div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Skills;
