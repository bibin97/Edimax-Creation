import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'WORK', href: '/#work' },
    { name: 'SERVICES', href: '/services' },
    { name: 'AGENCY', href: '/agency' },
    { name: 'INSIGHTS', href: '#' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 bg-[#0f0f0f]/90 backdrop-blur-md border-b border-white/5' : 'py-8 bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-xl font-bold tracking-tight text-white hover:text-white/80 transition-colors">
            EDIMAX CREATIONS
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href.split('#')[0] && link.href !== '/#work';
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-[11px] font-semibold tracking-[0.15em] transition-colors ${
                    isActive 
                      ? 'text-accent-red border-b border-accent-red pb-1' 
                      : 'text-white/70 hover:text-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              to="/contact"
              className="bg-accent-red text-white text-[11px] font-bold tracking-[0.1em] px-8 py-3 hover:bg-accent-red/90 transition-colors inline-block"
            >
              LET'S TALK
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 p-8 bg-[#0f0f0f] border-t border-white/5 md:hidden">
          <div className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="text-sm font-semibold tracking-[0.15em] text-white hover:text-accent-red transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-accent-red text-white text-xs font-bold tracking-[0.1em] px-8 py-4 inline-block mt-4"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              LET'S TALK
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
