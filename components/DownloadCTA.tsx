
import React from 'react';
import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

const DownloadCTA: React.FC = () => {
  return (
    <section id="download" className="relative py-24 md:py-40 bg-[#0A1128] overflow-hidden">
      {/* Top Border Accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />

      {/* Background Architectural Texture */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=2000&auto=format" 
          className="w-full h-full object-cover opacity-[0.07] mix-blend-overlay"
          alt="Luxury Architecture Texture"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1128] via-transparent to-[#0A1128]" />
      </div>

      {/* Cinematic Lighting Orbs */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-[#D4AF37]/10 blur-[150px] rounded-full" />
      <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-blue-500/10 blur-[150px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
          
          <div className="lg:w-1/2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <TextReveal as="h2" className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-8 md:mb-10 leading-[1] text-white">
                Your Luxury <br />
                Stay Starts <span className="text-[#D4AF37]">Now.</span>
              </TextReveal>
              <TextReveal as="p" delay={0.2} className="text-lg md:text-2xl text-white/50 mb-12 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Experience co-living like never before. Join the elite community of residents finding their homes with LuxStay.
              </TextReveal>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-5 sm:space-y-0 sm:space-x-8">
                {/* App Store Button */}
                <motion.button 
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-64 h-24 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl flex items-center px-8 space-x-5 hover:border-[#D4AF37]/40 hover:bg-white/10 transition-all shadow-2xl group"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform">🍏</span>
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-black tracking-[0.3em] text-[#D4AF37]">App Store</p>
                    <p className="text-xl font-bold leading-none text-white">Download</p>
                  </div>
                </motion.button>
                
                {/* Play Store Button */}
                <motion.button 
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full sm:w-64 h-24 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl flex items-center px-8 space-x-5 hover:border-[#D4AF37]/40 hover:bg-white/10 transition-all shadow-2xl group"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform">🤖</span>
                  <div className="text-left">
                    <p className="text-[10px] uppercase font-black tracking-[0.3em] text-[#D4AF37]">Play Store</p>
                    <p className="text-xl font-bold leading-none text-white">Get it on</p>
                  </div>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Large Floating Device Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 100, rotate: 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:w-1/2 flex justify-center lg:justify-end"
          >
            <div className="relative w-72 md:w-80 lg:w-[440px] aspect-[9/19.5] bg-gray-950 rounded-[3.5rem] md:rounded-[4.5rem] border-[10px] md:border-[16px] border-[#111418] shadow-[0_100px_200px_-40px_rgba(0,0,0,1)] overflow-hidden">
               <img 
                src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format" 
                className="w-full h-full object-cover brightness-[0.7] contrast-[1.1] grayscale-[20%]" 
                alt="LuxStay App"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent pointer-events-none" />
              
              {/* UI Overlay Simulation */}
              <div className="absolute bottom-12 left-8 right-8 space-y-4">
                <div className="w-1/3 h-1.5 bg-[#D4AF37] rounded-full" />
                <div className="w-full h-4 bg-white/10 rounded-full blur-[1px]" />
                <div className="w-4/5 h-4 bg-white/10 rounded-full blur-[1px]" />
              </div>

              {/* Device Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#111418] rounded-b-[2rem] z-20" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCTA;
