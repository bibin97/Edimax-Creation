import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How long does a typical project take?',
    answer: 'Timeline varies depending on the service. A brand strategy might take 2-4 weeks, while a full digital transformation can take 2-3 months.',
  },
  {
    question: 'Do you offer custom pricing for small businesses?',
    answer: 'Yes, we have flexible packages designed to scale with your business growth. We focus on ROI-driven results for every budget.',
  },
  {
    question: 'What industries do you specialize in?',
    answer: 'We specialize in Tech, Luxe E-commerce, Real Estate, and Lifestyle brands, but our strategy-first approach works across all sectors.',
  },
  {
    question: 'How do you measure success?',
    answer: 'We set clear KPIs at the start of every project—whether it\'s engagement rates, conversion growth, or brand sentiment scores.',
  },
];

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`rounded-2xl border transition-all duration-300 ${isOpen ? 'bg-white/5 border-white/20' : 'border-white/10 hover:border-white/20'}`}>
      <button
        onClick={onClick}
        className="w-full px-6 py-6 flex items-center justify-between text-left"
      >
        <span className="text-lg font-bold">{question}</span>
        <div className={`p-2 rounded-xl transition-colors ${isOpen ? 'bg-accent-red text-white' : 'bg-white/5 text-white/40'}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      {isOpen && (
        <div className="px-6 pb-6 text-white/50 leading-relaxed font-medium">
          {answer}
        </div>
      )}
    </div>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-24 relative bg-transparent">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold">
              Common <span className="text-gradient">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                {...faq}
                isOpen={openIndex === index}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
