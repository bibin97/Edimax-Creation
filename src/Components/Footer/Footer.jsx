import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-teal-700 via-teal-800 to-cyan-900 text-gray-200 py-12 px-6 mt-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand Section */}
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold text-white">Mash Magic</h2>
          <p className="text-gray-300 leading-relaxed">
            Personalized mentorship for every learner.  
            Helping children learn their way and succeed their way.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-yellow-400 transition-colors duration-200">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-yellow-400 transition-colors duration-200">
                About
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-yellow-400 transition-colors duration-200">
                Services
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-yellow-400 transition-colors duration-200">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-white">Get in Touch</h3>
          <p>📍 Kochi, Kerala</p>
          <p>📞 +91 98765 43210</p>
          <p>📧 support@mashmagic.in</p>
          <div className="flex space-x-4 pt-3">
            <a href="#" className="hover:scale-110 transition-transform">
              <i className="fab fa-facebook text-2xl"></i>
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a href="#" className="hover:scale-110 transition-transform">
              <i className="fab fa-linkedin text-2xl"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center text-sm text-gray-400 border-t border-white/10 pt-6">
        © {new Date().getFullYear()} Mash Magic. All rights reserved.
      </div>
    </footer>
  );
}
