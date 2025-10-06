import React from "react";
import "../styles/Projects.css";
import Footer from "../components/Footer";

const Projects = () => {
  return (
    <>
      <div className="projects-container">
        {/* Projects Section */}
        <section className="projects">
          <h2>My Projects</h2>
          <p className="projects-intro">
            Here are some of the projects I’ve worked on. Each one showcases my
            skills in design, development, and problem-solving.
          </p>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <video
                src="/images/book_management.mp4"
                className="project-video"
                autoPlay
                loop
                muted
                playsInline
              ></video>
              <div className="project-info">
                <h3>Book Management System</h3>
                <p>
                  A JavaScript web app with CRUD operations, localStorage, and
                  image uploads.
                </p>
                <a
                  href="https://github.com/SHERINAH5/Book-Management-System-JavaScript"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-btn"
                >
                  View Project
                </a>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <img
                src="/images/im4.png"
                alt="Placeholder Project"
                className="project-img"
              />
              <div className="project-info">
                <h3>Project Two</h3>
                <p>
                  A website for Shamba grains limited. It show cases the business products and allows farmers to also request for farm tools and equipment on credit
                </p>
                <a
                  href="https://shambagrains.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="view-btn"
                >
                  View Project
                </a>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <img
                src="/images/image.png"
                alt="Future Project"
                className="project-img"
              />
              <div className="project-info">
                <h3>Project</h3>
                <p>
                  My portfolio to show case my education background, skills and the projects I have worked on
                </p>
                <a
                  href="project"
                  className="view-btn"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Projects;
