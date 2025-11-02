import React, { useState } from "react";
import ScrollAnimation from "../../Components/ScrollAnimation/ScrollAnimation";

const servicesData = [
  {
    icon: "📱",
    title: "Social Media Management",
    description:
      "Build an active, engaging, and premium online presence with tailored strategies, creative content, and community building.",
    color: "from-purple-500 to-pink-500",
    features: ["Strategy Development", "Content Planning", "Community Management"]
  },
  {
    icon: "🎨",
    title: "Content Creation",
    description:
      "High-quality visuals, engaging reels, and storytelling content that captures your brand's identity.",
    color: "from-pink-500 to-red-500",
    features: ["Visual Design", "Video Production", "Brand Storytelling"]
  },
  {
    icon: "💼",
    title: "Brand Strategy & Design",
    description:
      "From logos to campaigns, we design a digital identity that reflects your lifestyle-driven brand.",
    color: "from-blue-500 to-purple-500",
    features: ["Logo Design", "Brand Identity", "Campaign Strategy"]
  },
  {
    icon: "🗺️",
    title: "Google My Business (GMB) Management",
    description:
      "Make your business visible where it matters most—on Google. We optimize and manage your GMB profile with regular updates, posts, reviews, and local visibility strategies.",
    color: "from-green-500 to-blue-500",
    features: ["Local SEO", "Review Management", "Local Visibility"]
  },
  {
    icon: "📸",
    title: "Production",
    description:
      "High-quality photoshoots and video production that give your brand the premium edge it deserves.",
    color: "from-yellow-500 to-orange-500",
    features: ["Photography", "Video Production", "Post-Production"]
  },
  {
    icon: "⭐",
    title: "Online Reputation Management (ORM)",
    description:
      "Monitor, manage, and enhance your online presence by handling reviews, customer feedback, and public perception.",
    color: "from-indigo-500 to-purple-500",
    features: ["Reputation Monitoring", "Crisis Management", "Brand Protection"]
  },
];

export default function Services() {
  const [hoveredService, setHoveredService] = useState(null);

  return (
    <section id="services" className="section px-4 py-20 max-w-7xl mx-auto relative">
      {/* Section Title */}
      <ScrollAnimation animationClass="fade-in-3d" delay={200}>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6">
            <span className="text-reveal-3d block">Our Services</span>
          </h2>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            Comprehensive digital marketing solutions designed to elevate your brand and drive real results.
          </p>
        </div>
      </ScrollAnimation>

      {/* Services Grid */}
      <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesData.map((service, index) => (
          <ScrollAnimation 
            key={index}
            animationClass="scale-3d" 
            delay={400 + (index * 200)}
          >
            <div
              className={`service-card bg-white/5 p-8 rounded-2xl border border-white/10 
                hover-lift-3d hover-glow-3d hover-morph-3d
                transform-gpu transition-all duration-700 relative overflow-hidden
                ${hoveredService === index ? "active" : ""}`}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              style={{ 
                transformStyle: 'preserve-3d',
                animationDelay: `${index * 100}ms`
              }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 transition-opacity duration-500 ${hoveredService === index ? 'opacity-10' : ''}`}></div>
              
              {/* Floating Icon */}
              <div className="relative z-10">
                <div className="service-icon text-6xl mb-6 transform-gpu transition-all duration-500 hover-flip-3d">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-reveal-3d">{service.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-6">{service.description}</p>
                
                {/* Features List */}
                <div className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <div 
                      key={featureIndex}
                      className="flex items-center space-x-2 hover-morph-3d"
                      style={{ animationDelay: `${featureIndex * 100}ms` }}
                    >
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span className="text-sm text-gray-400">{feature}</span>
                    </div>
                  ))}
                </div>
                
                {/* Call to Action */}
                <div className="mt-6">
                  <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-semibold rounded-full text-sm interactive-button hover-lift-3d">
                    Learn More
                  </button>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400/50 rounded-full animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-1 h-1 bg-pink-400/50 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </ScrollAnimation>
        ))}
      </div>

      {/* Bottom CTA Section */}
      <ScrollAnimation animationClass="fade-in-3d" delay={1800}>
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 p-12 rounded-3xl border border-purple-500/30 hover-morph-3d hover-glow-3d">
            <h3 className="text-3xl font-bold mb-4 text-reveal-3d">Ready to Transform Your Brand?</h3>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Let's discuss how our comprehensive services can elevate your business to new heights.
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-full text-lg interactive-button hover-lift-3d">
              Get Started Today
            </button>
          </div>
        </div>
      </ScrollAnimation>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-purple-400/30 rounded-full float-3d" style={{ animationDelay: '0s' }}></div>
      <div className="absolute top-40 right-20 w-2 h-2 bg-pink-400/30 rounded-full float-3d" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 left-20 w-4 h-4 bg-blue-400/30 rounded-full float-3d" style={{ animationDelay: '4s' }}></div>
    </section>
  );
}
