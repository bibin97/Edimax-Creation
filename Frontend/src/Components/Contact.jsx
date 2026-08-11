import React from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-accent-red font-semibold tracking-widest uppercase text-sm">
              Get in touch
            </span>
            <h2 className="text-5xl md:text-6xl font-bold mt-4 leading-tight">
              Ready to <span className="text-gradient">Dominate</span> <br />
              the Market?
            </h2>
            <p className="text-white/40 mt-8 text-lg max-w-md leading-relaxed font-medium">
              Join the elite category of brands that choose excellence over average. Let's build something legendary together.
            </p>

            <div className="mt-12 space-y-6">
              {[
                '100% Confidential Strategy Call',
                'Custom Growth Roadmap Provided',
                'Response within 12 Hours',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-accent-red/20 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-accent-red" />
                  </div>
                  <span className="font-bold text-white/80">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-10 rounded-[3rem] glass-morphism border border-white/10 shadow-2xl relative bg-white/5">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-red transition-colors text-white placeholder:text-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/60 ml-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-red transition-colors text-white placeholder:text-white/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Service Needed</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-red transition-colors text-white/40 appearance-none">
                  <option className="bg-transparent">Select a service</option>
                  <option className="bg-transparent">Social Media Management</option>
                  <option className="bg-transparent">Brand Strategy & Design</option>
                  <option className="bg-transparent">GMB Optimization</option>
                  <option className="bg-transparent">Video Production</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-white/60 ml-1">Your Message</label>
                <textarea
                  rows="4"
                  placeholder="Tell us about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent-red transition-colors text-white placeholder:text-white/20 resize-none"
                ></textarea>
              </div>

              <button className="w-full group py-5 bg-gradient-to-r from-accent-red to-white rounded-2xl font-bold text-lg flex items-center justify-center gap-3 hover:bg-opacity-90 active:scale-95 transition-all">
                <span>Start My Project</span>
                <Send className="w-5 h-5 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
