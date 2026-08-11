import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-200 py-12 px-6 mt-20 border-t border-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="flex flex-wrap gap-6 text-sm">
            <li>
              <a
                href="/"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/about"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="/services"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/contact"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div></div>
        <div></div>
      </div>

      {/* Bottom Section */}
      <div className="mt-10 text-center text-sm text-white border-t border-white pt-6">
        © {new Date().getFullYear()} Mash Magic. All rights reserved.
      </div>
    </footer>
  );
}
