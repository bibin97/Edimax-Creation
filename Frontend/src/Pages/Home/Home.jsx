import React from 'react';
import Hero from '../../Components/Hero';
import Portfolio from '../../Components/Portfolio';
import Services from '../../Components/Services';
import Cta from '../../Components/Cta';

const Home = () => {
  return (
    <div className="relative pt-24">
      <Hero />
      <Portfolio />
      <Services />
      <Cta 
        titlePart1="READY TO LEAVE THE"
        titleHollow="NOISE"
        titlePart2="BEHIND?"
        buttonText="START YOUR EVOLUTION"
        buttonLink="/contact"
      />
    </div>
  );
};

export default Home;
