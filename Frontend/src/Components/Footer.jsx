import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-24">
          
          {/* Logo & Description */}
          <div className="max-w-xs">
            <h2 className="text-2xl font-bold tracking-tight text-white mb-6">EDIMAX CREATIONS</h2>
            <p className="text-[11px] text-white/50 leading-relaxed tracking-wide">
              Creating digital masterpieces for the brands of tomorrow. 
              High-impact strategy meets elite creative execution.
            </p>
          </div>

          {/* Links Section */}
          <div className="flex gap-20">
            {/* Socials */}
            <div>
              <h4 className="text-[10px] font-bold text-accent-red tracking-widest uppercase mb-6">Social</h4>
              <ul className="space-y-4">
                {['INSTAGRAM', 'LINKEDIN', 'TWITTER'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[10px] text-white/60 hover:text-white tracking-widest transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-[10px] font-bold text-accent-red tracking-widest uppercase mb-6">Legal</h4>
              <ul className="space-y-4">
                {['PRIVACY POLICY', 'TERMS OF SERVICE'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[10px] text-white/60 hover:text-white tracking-widest transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10">
          <p className="text-[10px] text-white/30 tracking-widest uppercase">
            © 2024 EDIMAX CREATIONS. ALL RIGHTS RESERVED.
          </p>
          <div className="w-12 h-[1px] bg-accent-red hidden md:block"></div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
