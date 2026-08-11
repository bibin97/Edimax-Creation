import React from 'react';
import { Target, TrendingUp, MonitorPlay } from 'lucide-react';

const services = [
  {
    title: 'BRAND STRATEGY',
    description: 'We craft brand logic that powers an exact identity. Deep research & competitive positioning ensures every move generates measurable impact.',
    icon: <Target strokeWidth={1.5} size={32} className="text-accent-red" />
  },
  {
    title: 'DIGITAL MARKETING',
    description: 'Data-driven performance campaigns that translate into direct attribution. We find the audience where they are and convert them for your brand.',
    icon: <TrendingUp strokeWidth={1.5} size={32} className="text-accent-red" />
  },
  {
    title: 'CONTENT PRODUCTION',
    description: 'High-end cinematography and photography. We create the visual foundation that lifestyle brands rely upon for magnifying your audience.',
    icon: <MonitorPlay strokeWidth={1.5} size={32} className="text-accent-red" />
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-[#0f0f0f]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Header */}
        <div className="text-center mb-24">
          <h4 className="text-[10px] font-bold text-accent-red tracking-[0.2em] uppercase mb-4">
            Expertise
          </h4>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight uppercase">
            We Craft The Unforgettable<span className="text-accent-red">!</span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 divide-y md:divide-y-0 md:divide-x divide-white/[0.05]">
          {services.map((service, index) => (
            <div key={index} className="pt-12 md:pt-0 md:px-10 first:md:pl-0 last:md:pr-0">
              <div className="mb-8">
                {service.icon}
              </div>
              <h3 className="text-sm font-bold tracking-[0.1em] uppercase mb-4 text-white">
                {service.title}
              </h3>
              <p className="text-[11px] text-white/40 leading-[1.8] tracking-wide">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
