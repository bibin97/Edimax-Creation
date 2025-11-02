import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all ${scrolled ? "bg-black/90 backdrop-blur-md" : ""}`}>
      <div className="max-w-[1400px] mx-auto flex justify-between items-center p-6">
        <div className="text-2xl font-bold tracking-widest">EDIMAX</div>
        <ul className={`hidden md:flex gap-10 items-center`}>
          <li><a href="#home" className="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#contact" className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20">Get in Touch</a></li>
        </ul>
        <button className="md:hidden text-2xl" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>
      {mobileOpen && (
        <ul className="flex flex-col md:hidden bg-black/95 p-6 gap-6">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#contact" className="px-6 py-2 rounded-full bg-white/10 hover:bg-white/20">Get in Touch</a></li>
        </ul>
      )}
    </nav>
  );
}
