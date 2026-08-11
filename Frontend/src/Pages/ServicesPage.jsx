import React from 'react';
import { Megaphone, Image as ImageIcon, Compass, MapPin, Film, ShieldAlert } from 'lucide-react';

const servicesList = [
  {
    num: '01',
    title: 'SOCIAL MEDIA MANAGEMENT',
    desc: 'Architecting digital presence through curated narratives and community-first engagement strategies across all platforms.',
    icon: <Megaphone size={20} className="text-white" />,
    points: ['AUDIENCE ANALYSIS', 'PLATFORM ARCHITECTURE', 'COMMUNITY GROWTH']
  },
  {
    num: '02',
    title: 'CONTENT CREATION',
    desc: 'Developing cinematic visual assets designed to stop the scroll and deeply imprint brand identity in the consumer mind.',
    icon: <ImageIcon size={20} className="text-white" />,
    points: ['VERTICAL VIDEO PRODUCTION', 'EDITORIAL PHOTOGRAPHY', 'MOTION GRAPHICS']
  },
  {
    num: '03',
    title: 'BRAND STRATEGY',
    desc: 'Foundational identity systems that align visual aesthetics with high-level business objectives and market positioning.',
    icon: <Compass size={20} className="text-white" />,
    points: ['VISUAL IDENTITY SYSTEMS', 'BRAND TONE & VOICE', 'POSITIONING STRATEGY']
  },
  {
    num: '04',
    title: 'GOOGLE SEARCH ADS',
    desc: 'Dominating local search results through rigorous profile optimization and authority building for maximum reach.',
    icon: <MapPin size={20} className="text-white" />,
    points: ['LOCAL SEO OPTIMIZATION', 'PROFILE MANAGEMENT', 'REVIEW STRATEGY']
  },
  {
    num: '05',
    title: 'FULL PRODUCTION',
    desc: 'Full-scale creative production from concept development to high-end post-production delivery and mastering.',
    icon: <Film size={20} className="text-white" />,
    points: ['CREATIVE DIRECTION', 'ON-SITE FILMING', 'SOUND DESIGN']
  },
  {
    num: '06',
    title: 'REPUTATION MGMT',
    desc: 'Protecting and elevating brand sentiment across all digital touchpoints and search surfaces through proactive monitoring.',
    icon: <ShieldAlert size={20} className="text-white" />,
    points: ['CRISIS CONTROL', 'SENTIMENT MONITORING', 'BRAND SHIELDING']
  }
];

const ServicesPage = () => {
  return (
    <div className="relative pt-32 bg-[#0f0f0f]">
      
      {/* Header Section */}
      <section className="container mx-auto px-6 max-w-7xl mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7">
            <h4 className="text-[10px] font-bold text-accent-red tracking-[0.2em] uppercase mb-6">
              Our Expertise
            </h4>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter uppercase mb-8">
              Strategic <br /> Creativity <br /> For The <span className="text-accent-red">Digital <br /> Age.</span>
            </h1>
            <p className="text-[11px] text-white/50 leading-[2] tracking-wide max-w-md">
              We blend high-end fashion editorial aesthetics with aggressive digital performance to command attention and drive exponential growth for modern brands.
            </p>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/5] border-l border-b border-accent-red/20 pl-8 pb-8">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80" 
              alt="Services"
              className="w-full h-full object-cover grayscale opacity-80"
            />
          </div>

        </div>
      </section>

      {/* Grid Section */}
      <section className="py-24 bg-[#111111] border-y border-white/[0.03]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-12">
            
            {servicesList.map((service, index) => (
              <div key={index}>
                <div className="flex justify-between items-end mb-8 border-b border-white/[0.05] pb-6">
                  <div className="text-5xl font-black text-white/10 tracking-tighter leading-none">
                    {service.num}
                  </div>
                  <div>{service.icon}</div>
                </div>
                
                <h3 className="text-sm font-bold tracking-[0.1em] uppercase mb-4">
                  {service.title}
                </h3>
                <p className="text-[10px] text-white/40 leading-[1.8] tracking-wide mb-8 h-16">
                  {service.desc}
                </p>

                <ul className="space-y-4">
                  {service.points.map((point, i) => (
                    <li key={i} className="text-[9px] font-bold text-white/70 tracking-[0.15em] uppercase red-square-bullet">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#0f0f0f]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase mb-12">
            Ready To Evolve Your Digital Presence?
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="/contact" 
              className="w-full sm:w-auto px-10 py-4 bg-accent-red text-white text-[10px] font-bold tracking-[0.15em] uppercase hover:bg-accent-red/90 transition-colors"
            >
              Start A Project
            </a>
            <a 
              href="/#work" 
              className="w-full sm:w-auto px-10 py-4 bg-transparent border border-white/20 text-white text-[10px] font-bold tracking-[0.15em] uppercase hover:border-white transition-colors"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default ServicesPage;
