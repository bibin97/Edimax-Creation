import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden transition-all">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10 glass-morphism">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80" 
                alt="Our Team" 
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent-red rounded-3xl -z-10 blur-2xl opacity-20" />
          </div>

          <div>
            <span className="text-accent-red font-bold tracking-widest uppercase text-sm">
              Our Agency
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-8 leading-tight">
              We separate the <span className="text-gradient">exceptional</span> from the average.
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-6">
              Edimax Creations is not just a digital agency; we are your strategic partners in digital domination. We combine cutting-edge technology with high-end aesthetic designs to build brands that stand out in a crowded marketplace.
            </p>
            <p className="text-white/60 text-lg leading-relaxed mb-10">
              Our mission is to empower businesses with the tools they need to grow faster and smarter. From brand identity to full-scale production, we deliver excellence in every pixel.
            </p>
            
            <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-accent-red hover:text-white transition-all">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
