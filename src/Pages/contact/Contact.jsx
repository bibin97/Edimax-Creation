import React, { useState } from "react";
import ScrollAnimation from "../../Components/ScrollAnimation/ScrollAnimation";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFocus = (fieldName) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const { name, email, phone, service } = formData;

    if (name && email && phone && service) {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert("Thank you for your message! We will get back to you soon.");
      setFormData({ name: "", email: "", phone: "", service: "", message: "" });
    } else {
      alert("Please fill in all required fields.");
    }
    
    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="section px-4 py-20 max-w-7xl mx-auto relative">
      {/* Section Title */}
      <ScrollAnimation animationClass="fade-in-3d" delay={200}>
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-extrabold mb-6">
            <span className="text-reveal-3d block">Still Doubting?</span>
          </h2>
          <p className="text-purple-500 font-bold text-2xl mb-4">GET IN TOUCH WITH US!</p>
          <p className="text-gray-400 text-xl max-w-3xl mx-auto">
            Ready to transform your brand? Let's start the conversation and create something amazing together.
          </p>
        </div>
      </ScrollAnimation>

      <div className="contact-container grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="flex flex-col gap-8">
          <ScrollAnimation animationClass="slide-left-3d" delay={400}>
            <div className="info-card bg-white/5 p-8 rounded-2xl border border-white/10 hover-lift-3d hover-glow-3d transform-gpu transition-all duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="info-icon text-4xl text-purple-500 mb-4 hover-flip-3d">📍</div>
                <h4 className="text-2xl font-bold mb-2 text-reveal-3d">Location</h4>
                <p className="text-gray-300 text-lg">Navi Mumbai, Maharashtra</p>
                <div className="mt-4">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Available Worldwide</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animationClass="slide-left-3d" delay={600}>
            <div className="info-card bg-white/5 p-8 rounded-2xl border border-white/10 hover-lift-3d hover-glow-3d transform-gpu transition-all duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="info-icon text-4xl text-purple-500 mb-4 hover-flip-3d">📞</div>
                <h4 className="text-2xl font-bold mb-2 text-reveal-3d">Phone</h4>
                <p className="text-gray-300 text-lg">+91 75062 26350</p>
                <div className="mt-4">
                  <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Available 24/7</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>

          <ScrollAnimation animationClass="slide-left-3d" delay={800}>
            <div className="info-card bg-white/5 p-8 rounded-2xl border border-white/10 hover-lift-3d hover-glow-3d transform-gpu transition-all duration-700 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
              <div className="relative z-10">
                <div className="info-icon text-4xl text-purple-500 mb-4 hover-flip-3d">📧</div>
                <h4 className="text-2xl font-bold mb-2 text-reveal-3d">Email</h4>
                <p className="text-gray-300 text-lg">edimaxcreations@gmail.com</p>
                <div className="mt-4">
                  <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Quick Response</span>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>

        {/* Contact Form */}
        <ScrollAnimation animationClass="slide-right-3d" delay={1000}>
          <form
            onSubmit={handleSubmit}
            className="contact-form bg-white/5 p-10 rounded-2xl border border-white/10 hover-morph-3d hover-glow-3d transform-gpu transition-all duration-700 relative overflow-hidden"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-8 text-center text-reveal-3d">Send Us a Message</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="form-group">
                  <label htmlFor="name" className="block text-gray-300 font-medium mb-2 text-reveal-3d">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    required
                    className={`w-full p-4 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none transition-all duration-300 hover-morph-3d ${
                      focusedField === 'name' ? 'border-purple-500 bg-black/70 shadow-lg' : ''
                    }`}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="block text-gray-300 font-medium mb-2 text-reveal-3d">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={handleBlur}
                    placeholder="your@email.com"
                    required
                    className={`w-full p-4 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none transition-all duration-300 hover-morph-3d ${
                      focusedField === 'email' ? 'border-purple-500 bg-black/70 shadow-lg' : ''
                    }`}
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="phone" className="block text-gray-300 font-medium mb-2 text-reveal-3d">
                  Phone *
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => handleFocus('phone')}
                  onBlur={handleBlur}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className={`w-full p-4 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none transition-all duration-300 hover-morph-3d ${
                    focusedField === 'phone' ? 'border-purple-500 bg-black/70 shadow-lg' : ''
                  }`}
                />
              </div>

              <div className="mb-6">
                <label htmlFor="service" className="block text-gray-300 font-medium mb-2 text-reveal-3d">
                  Service Interested In *
                </label>
                <select
                  name="service"
                  id="service"
                  value={formData.service}
                  onChange={handleChange}
                  onFocus={() => handleFocus('service')}
                  onBlur={handleBlur}
                  required
                  className={`w-full p-4 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none transition-all duration-300 hover-morph-3d ${
                    focusedField === 'service' ? 'border-purple-500 bg-black/70 shadow-lg' : ''
                  }`}
                >
                  <option value="">Select a service</option>
                  <option value="social-media">Social Media Management</option>
                  <option value="content">Content Creation</option>
                  <option value="brand">Brand Strategy & Design</option>
                  <option value="gmb">Google My Business Management</option>
                  <option value="production">Production</option>
                  <option value="orm">Online Reputation Management</option>
                </select>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-gray-300 font-medium mb-2 text-reveal-3d">
                  Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => handleFocus('message')}
                  onBlur={handleBlur}
                  placeholder="Tell us about your project..."
                  className={`w-full p-4 bg-black/50 border border-white/10 rounded-xl text-white focus:outline-none transition-all duration-300 hover-morph-3d min-h-[120px] ${
                    focusedField === 'message' ? 'border-purple-500 bg-black/70 shadow-lg' : ''
                  }`}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-8 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-xl shadow-lg interactive-button hover-lift-3d transition-all duration-300 ${
                  isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Sending...
                  </div>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
          </form>
        </ScrollAnimation>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 right-10 w-3 h-3 bg-purple-400/30 rounded-full float-3d" style={{ animationDelay: '0s' }}></div>
      <div className="absolute bottom-20 left-10 w-2 h-2 bg-pink-400/30 rounded-full float-3d" style={{ animationDelay: '3s' }}></div>
      <div className="absolute top-1/2 right-20 w-1 h-1 bg-blue-400/30 rounded-full float-3d" style={{ animationDelay: '6s' }}></div>
    </section>
  );
}
