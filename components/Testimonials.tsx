
import React from 'react';
import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../constants';
import TextReveal from './TextReveal';

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-32 bg-[#0A1128] overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-20">
          <div className="md:w-1/3 text-center md:text-left">
            <TextReveal className="text-[#D4AF37] font-black uppercase tracking-[0.4em] text-xs mb-6">
              Verified Experiences
            </TextReveal>
            <TextReveal as="h3" delay={0.2} className="text-6xl font-serif font-bold mb-12 leading-[1.1]">
              What Our <br/><span className="text-[#D4AF37]">Community</span> <br/>Says
            </TextReveal>
            <div className="flex space-x-6 justify-center md:justify-start">
              <motion.div 
                whileHover={{ scale: 1.1, backgroundColor: '#D4AF37', color: '#0A1128' }}
                className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer transition-all shadow-2xl text-xl"
              >
                ←
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.1, backgroundColor: '#D4AF37', color: '#0A1128' }}
                className="w-16 h-16 rounded-[1.5rem] bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer transition-all shadow-2xl text-xl"
              >
                →
              </motion.div>
            </div>
          </div>

          <div className="md:w-2/3 flex space-x-12 overflow-x-auto pb-16 pt-4 scrollbar-hide snap-x">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                className="min-w-[340px] md:min-w-[500px] bg-gradient-to-br from-white/[0.06] to-white/[0.01] p-14 rounded-[4rem] border border-white/10 relative backdrop-blur-md group hover:bg-white/[0.08] transition-all duration-700 snap-center shadow-2xl"
              >
                <div className="absolute top-14 right-14 text-8xl text-[#D4AF37]/10 font-serif group-hover:text-[#D4AF37]/20 transition-all">"</div>
                <p className="text-2xl text-[#F8F5F0]/80 italic mb-14 leading-[1.6] z-10 relative font-medium">
                  {t.text}
                </p>
                <div className="flex items-center space-x-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-[#D4AF37]/20 blur-lg rounded-full" />
                    <img 
                      src={t.avatar} 
                      alt={t.name}
                      className="w-20 h-20 rounded-3xl object-cover border-2 border-[#D4AF37]/40 shadow-2xl relative z-10"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl tracking-tight">{t.name}</h4>
                    <p className="text-xs text-[#F8F5F0]/40 tracking-[0.3em] uppercase font-black mt-2">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
