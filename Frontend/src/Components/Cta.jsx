import React from 'react';
import { Link } from 'react-router-dom';

const Cta = ({ titlePart1, titleHollow, titlePart2, buttonText, buttonLink }) => {
  return (
    <section className="py-32 bg-[#111111] border-t border-white/[0.03]">
      <div className="container mx-auto px-6 text-center">
        
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase mb-12 leading-[1.1]">
          {titlePart1} <br />
          <span className="text-hollow">{titleHollow}</span> <span className="text-accent-red">{titlePart2}</span>
        </h2>

        <Link 
          to={buttonLink}
          className="inline-block px-10 py-4 bg-accent-red text-white text-[11px] font-bold tracking-[0.15em] uppercase hover:bg-accent-red/90 transition-colors"
        >
          {buttonText}
        </Link>
        
      </div>
    </section>
  );
};

export default Cta;
