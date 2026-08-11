import React from 'react';

const stats = [
  { label: 'Growth in Engagement', value: '3x', suffix: '' },
  { label: 'Happy Clients', value: '50', suffix: '+' },
  { label: 'Successful Campaigns', value: '100', suffix: '+' },
  { label: 'Client Satisfaction', value: '98', suffix: '%' },
];

const Stats = () => {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="p-12 md:p-20 rounded-[3rem] glass-morphism border border-white/10 relative overflow-hidden bg-white/5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <h3 className="text-5xl md:text-6xl font-bold mb-4 text-gradient tabular-nums">
                  {stat.value}{stat.suffix}
                </h3>
                <p className="text-white/40 text-sm md:text-base font-medium uppercase tracking-widest leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;
