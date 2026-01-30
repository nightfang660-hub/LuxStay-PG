
import React from 'react';
import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

const featureItems = [
  {
    title: "Verified PGs",
    description: "Every property is hand-checked by our experts for your safety.",
    icon: "✅",
    color: "from-blue-50 to-transparent",
    iconBg: "bg-blue-600/5"
  },
  {
    title: "Zero Brokerage",
    description: "Pay for your stay, not for the middlemen. Honest pricing always.",
    icon: "💰",
    color: "from-amber-50 to-transparent",
    iconBg: "bg-amber-600/5"
  },
  {
    title: "Safe & Hygienic",
    description: "Regular cleaning and strict sanitization protocols in every stay.",
    icon: "✨",
    color: "from-emerald-50 to-transparent",
    iconBg: "bg-emerald-600/5"
  },
  {
    title: "Instant Booking",
    description: "Find, visit, and book your dream space in under 5 minutes.",
    icon: "⚡",
    color: "from-purple-50 to-transparent",
    iconBg: "bg-purple-600/5"
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-32 bg-white relative border-b border-black/5 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-28">
          <TextReveal className="text-[#D4AF37] font-black uppercase tracking-[0.4em] text-[10px] mb-6">
            WHY CHOOSE LUXSTAY
          </TextReveal>
          <TextReveal as="h3" delay={0.2} className="text-5xl md:text-7xl font-serif font-bold text-[#05070A]">
            Designed for the <span className="italic text-[#D4AF37]">Discerning</span> Lifestyle
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`relative p-10 rounded-[2.5rem] bg-gradient-to-br ${item.color} border border-black/5 hover:border-[#D4AF37]/30 transition-all duration-700 group overflow-hidden bg-white shadow-sm hover:shadow-2xl`}
            >
              <div className={`text-4xl mb-8 ${item.iconBg} w-16 h-16 rounded-2xl flex items-center justify-center border border-black/5 group-hover:scale-110 transition-transform duration-700`}>
                {item.icon}
              </div>
              <h4 className="text-2xl font-bold mb-4 tracking-tight text-[#05070A] group-hover:text-[#D4AF37] transition-colors">{item.title}</h4>
              <p className="text-[#05070A]/50 text-sm leading-relaxed font-medium">
                {item.description}
              </p>
              
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-[#D4AF37]/5 blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
