import ParticleEffect from '../../Components/ParticleEffect/ParticleEffect';
import ScrollAnimation from '../../Components/ScrollAnimation/ScrollAnimation';

function Home() {
  return (
    <div className="relative">
      {/* Particle Background */}
      <ParticleEffect particleCount={80} color="rgba(147, 51, 234, 0.4)" />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Animated Background Text */}
        <div className="absolute top-1/2 left-1/2 text-[22vw] font-black text-white/5 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none float-3d">
          EDIMAX
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-purple-500/30 rounded-full float-3d" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-32 w-6 h-6 bg-pink-500/30 rounded-full float-3d" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 left-40 w-3 h-3 bg-blue-500/30 rounded-full float-3d" style={{ animationDelay: '4s' }}></div>

        {/* Main Content */}
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 py-12">
          <ScrollAnimation animationClass="slide-left-3d" delay={100}>
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6 leading-tight">
              <span className="block text-reveal-3d">LET'S TURN YOUR</span>
              <span className="block text-reveal-3d" style={{ animationDelay: '0.1s' }}>BUSINESS INTO</span>
              <span className="block text-reveal-3d" style={{ animationDelay: '0.2s' }}>A BRAND!</span>
            </h1>
          </ScrollAnimation>

          <ScrollAnimation animationClass="fade-in-3d" delay={800}>
            <p className="text-gray-400 mb-4 text-xl max-w-2xl">
              Edimax Creations is a digital marketing agency that transforms businesses into powerful brands through innovative strategies and creative excellence.
            </p>
          </ScrollAnimation>

          <ScrollAnimation animationClass="fade-in-3d" delay={1000}>
            <p className="text-gray-500 mb-8 text-lg max-w-2xl">
              We help businesses grow with social media management, content creation, and brand strategy that drives real results.
            </p>
          </ScrollAnimation>

          <ScrollAnimation animationClass="scale-3d" delay={1200}>
            {/* Buttons Section — perfectly aligned */}
            <div className="flex flex-wrap items-center justify-start gap-6">
              <a
                href="#services"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full bg-white text-black font-semibold interactive-button hover-lift-3d relative overflow-hidden min-w-[240px] text-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span className="relative z-10">Discover Our Services</span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 rounded-full border border-white text-white interactive-button hover-glow-3d relative overflow-hidden min-w-[240px] text-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <span className="relative z-10">Let's Work Together</span>
              </a>
            </div>
          </ScrollAnimation>

          {/* Scroll Indicator */}
          <ScrollAnimation animationClass="fade-in-3d" delay={1500}>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2"></div>
          </ScrollAnimation>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none"></div>
      </section>
    </div>
  );
}

export default Home;
