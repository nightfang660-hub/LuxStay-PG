
import React from 'react';
import { motion } from 'framer-motion';
import { WHO_WE_SERVE } from '../constants';
import TextReveal from './TextReveal';

const CategoryCard: React.FC<{ item: any; index: number }> = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: item.side === 'left' ? -100 : 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.2, delay: (index % 2) * 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-[500px] rounded-[3.5rem] overflow-hidden cursor-pointer bg-white border border-black/5"
    >
      {/* Background Image */}
      <img 
        src={item.image} 
        alt={item.title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 group-hover:rotate-1 brightness-[0.85] contrast-[1.1]"
      />
      
      {/* Cinematic Gradient Overlay - Inverted for Light Theme */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-60" />

      {/* Content */}
      <div className="absolute inset-0 p-12 flex flex-col justify-end z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + (index * 0.1) }}
        >
          <h4 className="text-4xl font-serif font-bold text-white mb-4 group-hover:text-[#D4AF37] transition-all duration-500 transform group-hover:-translate-y-2">
            {item.title}
          </h4>
          <p className="text-white/80 text-base font-medium leading-relaxed max-w-[240px] opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">
            {item.desc}
          </p>
          <div className="mt-8 w-12 h-1 bg-[#D4AF37] rounded-full group-hover:w-32 transition-all duration-700 shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
        </motion.div>
      </div>

      {/* Subtle Glow on Hover */}
      <div className="absolute inset-0 ring-1 ring-inset ring-black/5 group-hover:ring-[#D4AF37]/30 transition-all duration-700 rounded-[3.5rem]" />
    </motion.div>
  );
};

const UserCategories: React.FC = () => {
  return (
    <section id="community" className="py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-28">
          <TextReveal className="text-[#D4AF37] font-black uppercase tracking-[0.5em] text-[10px] md:text-xs mb-6">
            Curated For Excellence
          </TextReveal>
          <TextReveal as="h2" delay={0.2} className="text-5xl md:text-7xl font-serif font-bold text-[#05070A] leading-tight">
            Tailored Stays for <br />
            <span className="italic text-[#05070A]/30">Your Ambition</span>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WHO_WE_SERVE.map((item, index) => (
            <CategoryCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserCategories;
