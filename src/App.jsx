// import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import About from "./Pages/About/About";
import Services from "./Pages/Service/Service";
import Contact from "./Pages/contact/Contact";
import Footer from "./Components/Footer/Footer";
import ParticleEffect from "./Components/ParticleEffect/ParticleEffect";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
function App() {
 

  return (
    <div className="bg-black text-white font-sans relative overflow-hidden">
      {/* Global Particle Background */}
      <ParticleEffect particleCount={60} color="rgba(147, 51, 234, 0.2)" />

      <Navbar />
      <main className="relative z-10">
       <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/services" element={<Services />} />
  <Route path="/contact" element={<Contact />} />
</Routes>

      </main>
      <Footer />
    </div>
  );
}

export default App;
