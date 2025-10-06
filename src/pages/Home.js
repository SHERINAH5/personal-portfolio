import React from "react";
import "../styles/Home.css"; //  copy your old index.css styles here
import Footer from "../components/Footer";

const Home = () => {
  return (
    <>
      

      <section className="home-intro">
        <div className="intro-text">
          <h1>
            Hello, I'm <span>ARINDA SHERINAH</span>
          </h1>
          <p className="subtitle">Aspiring Web Developer</p>

          <div className="social-icons">
            <a href="https://twitter.com/Arinda_Sherry"><i className="fab fa-twitter"></i></a>
            <a href="https://linkedin.com/in/arinda-sherinah"><i className="fab fa-linkedin"></i></a>
            <a href="https://facebook.com/arinda.sherinah"><i className="fab fa-facebook"></i></a>
            <a href="https://snapchat.com/add/Sherry"><i className="fab fa-snapchat"></i></a>
          </div>

          <p className="bio">
            I'm a passionate Computer Science student at the Women's Institute of Technology and
            Innovation, with a dream of making technology more accessible and beautiful.
            I specialize in front-end development and love combining creativity with code
            to build exceptional user experiences.
          </p>
        </div>

        <div className="intro-image">
          <img src="/images/sher3.jpg" alt="Sherinah" />

        </div>
      </section>
      <Footer/>
    </>
  );
};

export default Home;
