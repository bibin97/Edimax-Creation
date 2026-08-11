import React, { useState } from "react";
import ScrollAnimation from "../../Components/ScrollAnimation/ScrollAnimation";

export default function About() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [activeCard, setActiveCard] = useState(null);

  const handleMouseEnter = (index) => setHoveredCard(index);
  const handleMouseLeave = () => setHoveredCard(null);
  const handleCardClick = (index) => setActiveCard(index);

  return (
    <section id="about" className="section px-4 py-16 max-w-7xl mx-auto relative">
      {/* Section Title */}
      <ScrollAnimation animationClass="fade-in-3d" delay={200}>
        <h2 className="section-title text-4xl md:text-6xl font-extrabold mb-16 text-center">
          <span className="text-reveal-3d block">Who We Are</span>
        </h2>
      </ScrollAnimation>

      {/* About Cards (aligned + equal height) */}
      <div className="about-content grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 items-stretch">
        {/* --- CARD 1 --- */}
        <ScrollAnimation animationClass="slide-left-3d" delay={400}>
          <div
            className={`about-card bg-white/5 p-8 rounded-2xl border 
              hover:border-white hover:bg-black
              hover-lift-3d hover-glow-3d
              transition-all duration-700 transform-gpu relative overflow-hidden
              ${activeCard === 0 ? "border-white shadow-[0_0_25px_3px_rgba(255,255,255,0.7)]" : "border-white/50"}
              ${hoveredCard === 0 ? "scale-[1.02]" : ""}
              h-full flex flex-col justify-between
            `}
            onMouseEnter={() => handleMouseEnter(0)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleCardClick(0)}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 text-reveal-3d">Our Story</h3>
              <p className="text-white leading-relaxed text-lg">
                At Edimax Creations, we don't just market products—we create stories
                that connect. With a strong focus on lifestyle-driven branding, we
                craft campaigns that are both creative and results-oriented.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm hover-morph-3d">Creative</span>
                <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm hover-morph-3d">Results</span>
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm hover-morph-3d">Innovation</span>
              </div>
            </div>
          </div>
        </ScrollAnimation>

        {/* --- CARD 2 --- */}
        <ScrollAnimation animationClass="slide-right-3d" delay={600}>
          <div
            className={`about-card bg-black p-8 rounded-2xl border 
              hover:border-white hover:bg-black
              hover-lift-3d hover-glow-3d
              transition-all duration-700 transform-gpu relative overflow-hidden
              ${activeCard === 1 ? "border-white shadow-[0_0_25px_3px_rgba(255,255,255,0.7)]" : "border-white"}
              ${hoveredCard === 1 ? "scale-[1.02]" : ""}
              h-full flex flex-col justify-between
            `}
            onMouseEnter={() => handleMouseEnter(1)}
            onMouseLeave={handleMouseLeave}
            onClick={() => handleCardClick(1)}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-6 text-reveal-3d">What We Believe In</h3>
              <ul className="belief-list list-none text-white space-y-4">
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

      {/* Vision Box - centered and aligned */}
      <ScrollAnimation animationClass="scale-3d" delay={800}>
        <div
          className="vision-box bg-black p-12 rounded-3xl border border-white
            hover:border-white hover:shadow-[0_0_25px_3px_rgba(255,255,255,0.5)]
            hover-lift-3d hover-glow-3d
            transform-gpu transition-all duration-700 relative overflow-hidden
            w-full max-w-6xl mx-auto"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 w-8 h-8 border border-white rounded-full animate-pulse"></div>
            <div className="absolute top-8 right-8 w-4 h-4 border border-red-500 rounded-full animate-pulse" style={{ animationDelay: "1s" }}></div>
            <div className="absolute bottom-8 left-8 w-6 h-6 border border-black rounded-full animate-pulse" style={{ animationDelay: "2s" }}></div>
          </div>

          <div className="relative z-10 text-center">
            <h3 className="text-4xl font-bold mb-6 text-reveal-3d border-white">Our Vision</h3>
            <p className="text-white leading-relaxed text-xl mb-8">
              To be the partner businesses trust when they want their brand to grow,
              engage, and stand out in the digital space.
            </p>

            {/* Sliding Button Effect */}
            <button className="relative px-8 py-3 bg-white text-black font-semibold rounded-full overflow-hidden group">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/60 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></span>
              <span className="relative z-10">Join Our Journey</span>
            </button>
          </div>
        </div>
      </ScrollAnimation>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-purple-500 rounded-full float-3d"></div>
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-pink-500 rounded-full float-3d"></div>
      <div className="absolute top-1/2 right-10 w-1 h-1 bg-blue-500 rounded-full float-3d"></div>
    </section>
  );
}
