import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO at Techflow',
    content: 'Working with Edimax transformed our digital presence. Their attention to detail and futuristic vision is second to none.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=cover&w=150&q=80',
  },
  {
    name: 'Michael Chen',
    role: 'Founder of Bloom',
    content: 'The results speak for themselves. We saw a 300% increase in engagement within the first three months of working together.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=cover&w=150&q=80',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Marketing Director',
    content: 'They don\'t just follow trends; they create them. If you want to dominate your industry, this is the agency you need.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=cover&w=150&q=80',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-white font-semibold tracking-widest uppercase text-sm">
            Client Love
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            What our partners <span className="text-gradient">say about us</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-[2rem] glass-morphism border border-white/5 relative group hover:border-white/30 transition-all duration-300 bg-white/5"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>

              <p className="text-white/70 text-lg mb-8 leading-relaxed italic">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-2xl object-cover ring-2 ring-white/10"
                />
                <div>
                  <h4 className="font-bold text-white">{item.name}</h4>
                  <p className="text-white/40 text-sm">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
