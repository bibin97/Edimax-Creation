import React from 'react';
import { ArrowUpRight, Globe, Share2, AtSign } from 'lucide-react';
import Cta from '../Components/Cta';

const ContactPage = () => {
  return (
    <div className="relative pt-32 bg-[#0f0f0f]">
      
      {/* Header Section */}
      <section className="container mx-auto px-6 max-w-7xl mb-24">
        <h4 className="text-[10px] font-bold text-accent-red tracking-[0.2em] uppercase mb-6">
          Get In Touch
        </h4>
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <h1 className="text-6xl md:text-8xl font-black leading-[1] tracking-tighter uppercase">
            Get In Touch <br />
            <span className="text-accent-red">With Us!</span>
          </h1>
          <p className="text-[11px] text-white/50 leading-[2] tracking-wide max-w-xs pb-4">
            From Navi Mumbai to the world. We are building the next generation of lifestyle brands through strategic storytelling and radical creativity.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-6 max-w-7xl mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column - Info & Map */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Info Card */}
            <div className="bg-[#111111] p-10 border border-white/[0.03]">
              <div className="mb-10">
                <h5 className="text-[9px] font-bold text-white/40 tracking-[0.2em] uppercase mb-4">The Studio</h5>
                <h3 className="text-sm font-bold tracking-[0.1em] uppercase mb-2">Navi Mumbai</h3>
                <p className="text-[10px] text-white/50 leading-[1.8] tracking-wide mb-4">
                  Sector 15, CBD Belapur,<br />
                  Navi Mumbai, Maharashtra 400614,<br />
                  India.
                </p>
                <a href="#" className="flex items-center gap-2 text-[9px] font-bold text-accent-red tracking-[0.15em] uppercase hover:text-white transition-colors">
                  View On Map <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="mb-10">
                <h5 className="text-[9px] font-bold text-white/40 tracking-[0.2em] uppercase mb-4">Say Hello</h5>
                <p className="text-sm font-bold tracking-wider mb-2">hello@edimaxcreations.com</p>
                <p className="text-sm font-bold tracking-wider">+91 9876 543 210</p>
              </div>

              <div>
                <h5 className="text-[9px] font-bold text-white/40 tracking-[0.2em] uppercase mb-4">Social Threads</h5>
                <div className="flex gap-4">
                  {[Globe, Share2, AtSign].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Image */}
            <div className="bg-[#111111] border border-white/[0.03] aspect-[4/3] w-full p-2">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" 
                alt="Map"
                className="w-full h-full object-cover grayscale opacity-50"
              />
            </div>
            
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-8 bg-[#111111] p-10 md:p-16 border border-white/[0.03]">
            <form className="space-y-12">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">Full Name</label>
                  <input type="text" placeholder="John Doe" className="input-minimal" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">Email Address</label>
                  <input type="email" placeholder="john@company.com" className="input-minimal" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">Company Name</label>
                  <input type="text" placeholder="Global Brands Inc." className="input-minimal" />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">Project Scope</label>
                  <select className="input-minimal appearance-none bg-transparent">
                    <option className="bg-[#111111]">Select Budget Range</option>
                    <option className="bg-[#111111]">$5k - $10k</option>
                    <option className="bg-[#111111]">$10k - $25k</option>
                    <option className="bg-[#111111]">$25k+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-6">
                <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">Services Required</label>
                <div className="flex flex-wrap gap-8">
                  {['Branding', 'Web Design', 'Campaigns', 'Strategy'].map((service, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <div className="w-4 h-4 border border-white/20 group-hover:border-accent-red transition-colors flex items-center justify-center">
                        <input type="checkbox" className="opacity-0 absolute" />
                        <div className="w-2 h-2 bg-accent-red opacity-0 group-has-[:checked]:opacity-100 transition-opacity"></div>
                      </div>
                      <span className="text-[10px] text-white/50 tracking-[0.1em] uppercase group-hover:text-white transition-colors">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-4">
                <label className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase">How can we help?</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us about your project..." 
                  className="input-minimal resize-none border-b border-white/20"
                ></textarea>
              </div>

              <button className="px-10 py-4 bg-accent-red text-white text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-accent-red/90 transition-colors mt-8">
                Send Message
              </button>

            </form>
          </div>

        </div>
      </section>

      <Cta 
        titlePart1="READY TO START YOUR NEXT"
        titleHollow="CREATIVE REVOLUTION?"
        titlePart2=""
        buttonText="JOIN THE MOVEMENT"
        buttonLink="/contact"
      />

    </div>
  );
};

export default ContactPage;
