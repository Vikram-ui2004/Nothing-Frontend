import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About"; // Import the About component

import Vent from "./components/Vents"; //
import Contact from "./components/Contact"; 


const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vent" element={<Vent />} />
        <Route path="/contact" element={<Contact />} />

 
      </Routes>
    </Router>
  );
};

export default App;
