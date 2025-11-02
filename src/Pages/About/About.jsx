import React, { useState } from "react";
import ScrollAnimation from "../../Components/ScrollAnimation/ScrollAnimation";

export default function About() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeCard, setActiveCard] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredCard(index);
    setActiveCard(index);
  };
  const handleMouseLeave = () => {
    setHoveredCard(null);
    setActiveCard(null);
  };

  return (
    <section id="about" className="section px-4 py-16 max-w-7xl mx-auto relative">
      {/* Section Title */}
      <ScrollAnimation animationClass="fade-in-3d" delay={200}>
        <h2 className="section-title text-4xl md:text-6xl font-extrabold mb-16 text-center">
          <span className="text-reveal-3d block">Who We Are</span>
        </h2>
      </ScrollAnimation>

      {/* About Cards */}
      <div className="about-content grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <ScrollAnimation animationClass="slide-left-3d" delay={400}>
          <div
            className={`about-card bg-white/5 p-8 rounded-2xl border-l-4 border-purple-600 
              hover:border-pink-600 hover:bg-white/10
              hover-lift-3d hover-glow-3d
              transition-all duration-700
              transform-gpu relative overflow-hidden
              ${hoveredCard === 0 ? "active" : ""}`}
            onMouseEnter={() => handleMouseEnter(0)}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Card Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 text-reveal-3d">Our Story</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                At Edimax Creations, we don't just market products—we create stories
                that connect. With a strong focus on lifestyle-driven branding, we
                craft campaigns that are both creative and results-oriented.
              </p>
              
              {/* Interactive Elements */}
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm hover-morph-3d">Creative</span>
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm hover-morph-3d">Results</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm hover-morph-3d">Innovation</span>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animationClass="slide-right-3d" delay={600}>
          <div
            className={`about-card bg-white/5 p-8 rounded-2xl border-l-4 border-purple-600 
              hover:border-pink-600 hover:bg-white/10
              hover-lift-3d hover-glow-3d
              transition-all duration-700
              transform-gpu relative overflow-hidden
              ${hoveredCard === 1 ? "active" : ""}`}
            onMouseEnter={() => handleMouseEnter(1)}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Card Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 text-reveal-3d">What We Believe In</h3>
              <ul className="belief-list list-none text-gray-300 space-y-4">
                <li className="relative pl-8 before:content-['✨'] before:absolute before:left-0 before:text-2xl before:animate-pulse hover-morph-3d">
                  <span className="text-lg">Creativity with purpose</span>
                </li>
                <li className="relative pl-8 before:content-['💫'] before:absolute before:left-0 before:text-2xl before:animate-pulse hover-morph-3d">
                  <span className="text-lg">Authentic connections</span>
                </li>
                <li className="relative pl-8 before:content-['🚀'] before:absolute before:left-0 before:text-2xl before:animate-pulse hover-morph-3d">
                  <span className="text-lg">Long-term brand building</span>
                </li>
              </ul>
            </div>
          </div>
        </ScrollAnimation>
      </div>

      {/* Vision Box */}
      <ScrollAnimation animationClass="scale-3d" delay={800}>
        <div
          className="vision-box bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-12 rounded-3xl border border-purple-500/30
            hover-morph-3d hover-glow-3d
            transform-gpu transition-all duration-700 relative overflow-hidden"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-8 h-8 border border-purple-400 rounded-full animate-pulse"></div>
            <div className="absolute top-8 right-8 w-4 h-4 border border-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute bottom-8 left-8 w-6 h-6 border border-blue-400 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-4xl font-bold mb-6 text-reveal-3d">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed text-xl">
              To be the partner businesses trust when they want their brand to grow,
              engage, and stand out in the digital space.
            </p>
            
            {/* Call to Action */}
            <div className="mt-8">
              <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-full interactive-button hover-lift-3d">
                Join Our Journey
              </button>
            </div>
          </div>
        </div>
      </ScrollAnimation>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-purple-400/50 rounded-full float-3d" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-pink-400/50 rounded-full float-3d" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 right-10 w-1 h-1 bg-blue-400/50 rounded-full float-3d" style={{ animationDelay: '6s' }}></div>
    </section>
  );
}
