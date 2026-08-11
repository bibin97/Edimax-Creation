import React from 'react';
import { Link } from 'react-router-dom';

const projects = [
  {
    name: 'THE NOIR COLLECTIVE',
    category: 'BRAND IDENTITY & COMMUNITY BUILDING',
    tag: 'LATEST WORK',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    className: 'lg:col-span-7'
  },
  {
    name: 'AURA SKINCARE',
    category: 'VISUAL IDENTITY & STRATEGY PACK',
    tag: 'VISUAL IDENTITY',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    className: 'lg:col-span-5'
  }
];

const Portfolio = () => {
  return (
    <section id="work" className="py-32 bg-[#111111] border-b border-white/[0.03]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h4 className="text-[10px] font-bold text-accent-red tracking-[0.2em] uppercase mb-4">
              Selected Work & Cases
            </h4>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
              The Work We Do<span className="text-accent-red">!</span>
            </h2>
          </div>
          <Link to="/#work" className="text-[10px] font-bold text-white tracking-[0.2em] uppercase hover:text-accent-red transition-colors pb-2 border-b border-white/20 hover:border-accent-red">
            View All Work
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {projects.map((project, index) => (
            <div key={index} className={`group cursor-pointer ${project.className}`}>
              
              <div className="relative overflow-hidden mb-6 bg-[#0f0f0f] aspect-[4/3] lg:aspect-auto lg:h-[450px]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />
                
                {/* Red Tag */}
                <div className="absolute bottom-6 left-6">
                  <div className="bg-accent-red text-white text-[9px] font-bold tracking-[0.15em] uppercase px-4 py-2">
                    {project.tag}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold tracking-tight uppercase mb-2 group-hover:text-accent-red transition-colors">
                  {project.name}
                </h3>
                <p className="text-[10px] text-white/40 tracking-[0.1em] uppercase">
                  {project.category}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;
