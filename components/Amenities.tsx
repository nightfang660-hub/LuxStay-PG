
import React from 'react';
import { motion } from 'framer-motion';
import { AMENITIES } from '../constants';
import TextReveal from './TextReveal';

const Amenities: React.FC = () => {
  return (
    <section id="amenities" className="py-20 md:py-32 bg-[#F9FAFB] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-[#D4AF37]/5 blur-[100px] md:blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-24">
          <TextReveal className="text-[#D4AF37] font-bold uppercase tracking-[0.4em] text-[10px] md:text-xs mb-4 md:mb-5">
            World-Class Living
          </TextReveal>
          <TextReveal as="h2" delay={0.2} className="text-4xl md:text-6xl font-serif font-bold mb-6 md:mb-8 text-[#05070A]">
            Amenities That <span className="text-[#D4AF37]">Define</span> Luxury
          </TextReveal>
          <TextReveal as="p" delay={0.4} className="text-[#05070A]/60 text-base md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
            Every LuxStay location is hand-picked to provide a premium community experience with top-tier facilities for the modern professional.
          </TextReveal>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-8">
          {AMENITIES.map((amenity, index) => (
            <motion.div
              key={amenity.id}
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100 
              }}
              whileHover={{ 
                y: -10, 
                backgroundColor: '#FFFFFF',
                borderColor: 'rgba(212, 175, 55, 0.3)',
                transition: { duration: 0.3 } 
              }}
              className="flex flex-col items-center p-6 md:p-10 bg-white border border-black/5 rounded-2xl md:rounded-[2rem] transition-all duration-300 group shadow-lg shadow-black/[0.02]"
            >
              <motion.div 
                className="text-3xl md:text-5xl mb-4 md:mb-6 grayscale group-hover:grayscale-0 transition-all duration-500"
                whileHover={{ scale: 1.2, rotate: 5 }}
              >
                {amenity.icon}
              </motion.div>
              <span className="text-[9px] md:text-xs font-black uppercase tracking-[0.2em] text-center text-[#05070A]/70 group-hover:text-[#05070A] transition-colors">{amenity.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
