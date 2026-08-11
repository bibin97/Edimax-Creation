import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 overflow-hidden bg-[#0f0f0f]">
      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="text-center">
          
          <h1 className="text-6xl md:text-8xl lg:text-[110px] font-black leading-[0.9] tracking-tighter mb-8 text-white uppercase">
            Let's Turn Your <br />
            Business Into A <br />
            <span className="text-accent-red">Brand!</span>
          </h1>

          <p className="text-sm md:text-base text-white/50 mb-12 max-w-2xl mx-auto leading-relaxed tracking-wide">
            We specialize in creating digital masterpieces for companies that refuse to be ordinary. 
            High-impact storytelling meets aggressive technical precision.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto px-10 py-4 bg-accent-red text-white text-xs font-bold tracking-[0.15em] uppercase hover:bg-accent-red/90 transition-colors"
            >
              Start A Project
            </Link>

            <Link 
              to="/agency" 
              className="w-full sm:w-auto px-10 py-4 bg-transparent border border-white/20 text-white text-xs font-bold tracking-[0.15em] uppercase hover:border-white transition-colors"
            >
              Our Process
            </Link>
          </div>
        </div>
      </div>
      
      {/* Bottom faint line */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-white/[0.03]"></div>
    </section>
  );
};

export default Hero;
