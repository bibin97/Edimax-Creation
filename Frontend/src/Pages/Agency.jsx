import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, MoveVertical, Infinity } from 'lucide-react';
import Cta from '../Components/Cta';

const Agency = () => {
  return (
    <div className="relative pt-32 bg-[#0f0f0f]">
      
      {/* Header Section */}
      <section className="container mx-auto px-6 max-w-7xl mb-24">
        <h4 className="text-[10px] font-bold text-accent-red tracking-[0.2em] uppercase mb-6">
          About The Agency
        </h4>
        <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black leading-[0.9] tracking-tighter uppercase mb-20">
          <span className="text-white block">Beyond</span>
          <span className="text-hollow block">Agency.</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Image */}
          <div className="relative aspect-[4/5] bg-secondary-dark w-full">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Our Team"
              className="w-full h-full object-cover grayscale opacity-80"
            />
            <div className="absolute bottom-6 left-6 bg-accent-red text-white text-[10px] font-bold tracking-[0.1em] px-4 py-2">
              EST. 2018
            </div>
          </div>

          {/* Who we are */}
          <div className="lg:pt-20 lg:pl-10">
            <h3 className="text-2xl font-bold uppercase tracking-tight mb-4">Who We Are</h3>
            <div className="w-10 h-[2px] bg-accent-red mb-8"></div>
            
            <p className="text-[11px] text-white/50 leading-[2] tracking-wide mb-6">
              Edimax Creations is a multi-disciplinary creative powerhouse operating at the intersection of high-end storytelling and technical precision. We don't just manage brands; we architect legacies for the digital era.
            </p>
            <p className="text-[11px] text-white/50 leading-[2] tracking-wide">
              Founded on the principle that digital impact requires a soul, we blend the strategic rigor of a consultancy with the unbridled imagination of a production house. Our team is a collective of rebels, thinkers, and makers dedicated to pushing the boundaries of what's possible in brand communication.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 bg-[#111111] border-y border-white/[0.03]">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="text-center mb-16 flex flex-col items-center">
            <h2 className="text-3xl font-bold uppercase tracking-tight mb-4">Our Philosophy</h2>
            <div className="w-10 h-[2px] bg-accent-red"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#0f0f0f] p-10 border border-white/[0.03]">
              <Zap className="text-accent-red mb-8" size={24} />
              <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase mb-4 leading-relaxed">
                Creativity With <br /> Purpose
              </h3>
              <p className="text-[10px] text-white/40 leading-[1.8] tracking-wide">
                We reject art for art's sake. Every pixel, every frame, and every word is engineered to drive a specific human response and business outcome.
              </p>
            </div>

            <div className="bg-[#0f0f0f] p-10 border border-white/[0.03]">
              <MoveVertical className="text-accent-red mb-8" size={24} />
              <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase mb-4 leading-relaxed">
                Authentic <br /> Connections
              </h3>
              <p className="text-[10px] text-white/40 leading-[1.8] tracking-wide">
                In a world of noise, truth is the only signal. We build bridges between brands and their audiences through radical honesty and lifestyle-driven narratives.
              </p>
            </div>

            <div className="bg-[#0f0f0f] p-10 border border-white/[0.03]">
              <Infinity className="text-accent-red mb-8" size={24} />
              <h3 className="text-[11px] font-bold tracking-[0.1em] uppercase mb-4 leading-relaxed">
                Long-Term Brand <br /> Building
              </h3>
              <p className="text-[10px] text-white/40 leading-[1.8] tracking-wide">
                We don't chase viral moments; we build cultural landmarks. Our focus is on the compound interest of a well-executed brand strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-32 bg-[#0f0f0f]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-8 leading-[1.2]">
                Our Vision Is To <br />
                <span className="text-accent-red italic">Redefine</span> <br />
                The Digital Horizon.
              </h2>
              <p className="text-[11px] text-white/50 leading-[2] tracking-wide mb-6 max-w-md">
                We envision a future where technology doesn't just deliver content, but facilitates profound human experiences. A future where brands are seen as community pillars rather than just commercial entities.
              </p>
              <p className="text-[11px] text-white/50 leading-[2] tracking-wide mb-16 max-w-md">
                By 2030, Edimax Creations aims to be the global benchmark for creative excellence, leading the charge in sustainable, high-impact digital storytelling that transcends platforms and cultures.
              </p>

              <div className="flex gap-16">
                <div>
                  <div className="text-5xl font-black text-accent-red tracking-tighter mb-2">120+</div>
                  <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/50">Brands Scaled</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-accent-red tracking-tighter mb-2">15</div>
                  <div className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/50">Global Awards</div>
                </div>
              </div>
            </div>

            <div className="relative aspect-[3/4] lg:h-[600px] w-full ml-auto">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80" 
                alt="Architecture"
                className="w-full h-full object-cover grayscale opacity-50"
              />
              <div className="absolute bottom-10 -left-10 bg-accent-red p-8">
                <p className="text-[10px] font-bold text-white tracking-[0.1em] uppercase leading-relaxed text-center mb-4">
                  Future<br />Forward<br />Thinking
                </p>
                <div className="w-4 h-4 border-r-2 border-t-2 border-white mx-auto transform -rotate-45"></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Cta 
        titlePart1="READY TO GO"
        titleHollow=""
        titlePart2="BEYOND?"
        buttonText="START A PROJECT"
        buttonLink="/contact"
      />
    </div>
  );
};

export default Agency;
