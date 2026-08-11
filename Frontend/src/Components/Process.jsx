import React from 'react';
import { Search, Lightbulb, Zap, Rocket } from 'lucide-react';

const steps = [
  {
    title: 'Research',
    desc: 'Deep dive into your market and competitors to find untapped opportunities.',
    icon: <Search className="w-6 h-6" />,
  },
  {
    title: 'Strategy',
    desc: 'Developing a bulletproof roadmap tailored to your business goals.',
    icon: <Lightbulb className="w-6 h-6" />,
  },
  {
    title: 'Execution',
    desc: 'Our experts bring the vision to life with precision and creativity.',
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: 'Growth',
    desc: 'Continuous optimization to ensure your brand keeps scaling upward.',
    icon: <Rocket className="w-6 h-6" />,
  },
];

const Process = () => {
  return (
    <section id="process" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="text-gradient">Strategic Process</span>
          </h2>
          <p className="text-white/40 mt-4 max-w-xl mx-auto">
            We follow a proven methodology to ensure every project delivers maximum impact.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/10 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className="relative flex flex-col items-center text-center group"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:bg-accent-red group-hover:text-white transition-all duration-300">
                  {step.icon}
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-transparent border border-white/10 flex items-center justify-center text-[10px] font-bold">
                    0{index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-white/40 leading-relaxed text-sm transition-colors">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
