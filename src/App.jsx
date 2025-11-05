// import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Services from "./Pages/Service/Service";
import Contact from "./Pages/contact/Contact";
import Footer from "./Components/Footer/Footer";
import LoadingScreen from "./Components/Loadingscreen";
import ParticleEffect from "./Components/ParticleEffect/ParticleEffect";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import { Link } from "react-router-dom";
function App() {
  // const [isLoading, setIsLoading] = useState(true);

  // useEffect(() => {
  //   // Simulate loading time
  //   const timer = setTimeout(() => {
  //     setIsLoading(false);
  //   }, 3000);

  //   return () => clearTimeout(timer);
  // }, []);

  // const handleLoadingComplete = () => {
  //   setIsLoading(false);
  // };

  // if (isLoading) {
  //   return <LoadingScreen onComplete={handleLoadingComplete} />;
  // }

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
