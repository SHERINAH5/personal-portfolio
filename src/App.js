import React from "react";
import "./App.css"
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Contacts from "./pages/Contact";   
import Projects from "./pages/Project";  


function App() {
  return (
    <>
      <Navbar /> {/* persistent navbar */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="/skills" element={<Skills />} />
      </Routes>
   
     
    </>
  );
}

export default App;
