
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

const MOCKUP_IMAGES = [
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=800&auto=format',
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format',
  'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=800&auto=format',
  'https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format'
];

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 150]);
  const opacityFade = useTransform(scrollY, [0, 300], [1, 0]);
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % MOCKUP_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#05070A]">
      <motion.div style={{ y: yParallax }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/75 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop" 
          className="w-full h-full object-cover grayscale-[20%] brightness-[0.5]"
          alt="Luxury Interior"
        />
      </motion.div>

      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#D4AF37]/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center justify-between pt-24 pb-16 md:pt-32">
        <div className="lg:w-1/2 text-center lg:text-left mb-12 lg:mb-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-[#D4AF37] uppercase tracking-[0.5em] text-[10px] md:text-xs font-black mb-6">
              Redefining Urban Stays
            </h2>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 leading-[1.1] text-white">
              Your Dream <br />
              Stay <span className="text-[#D4AF37] italic">Awaits.</span>
            </h1>
            <p className="text-base md:text-xl text-white/60 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Experience hand-picked co-living spaces for high-achievers. Verified, premium, and seamless.
            </p>
            <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6 justify-center lg:justify-start">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('download')}
                className="w-full sm:w-auto bg-[#D4AF37] text-[#05070A] px-10 py-4 md:px-12 md:py-5 rounded-2xl text-base md:text-lg font-black uppercase tracking-widest shadow-2xl shadow-[#D4AF37]/20"
              >
                Download App
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.05)' }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('properties')}
                className="w-full sm:w-auto bg-transparent border border-white/20 text-white px-10 py-4 md:px-12 md:py-5 rounded-2xl text-base md:text-lg font-bold backdrop-blur-md"
              >
                View Stays
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="w-full max-w-[280px] md:max-w-xs lg:w-1/2 flex justify-center lg:justify-end"
        >
           <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full aspect-[9/19.5] bg-black rounded-[2.5rem] md:rounded-[3.5rem] border-[8px] md:border-[12px] border-[#111418] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="relative w-full h-full bg-black">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentImageIndex}
                    src={MOCKUP_IMAGES[currentImageIndex]}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.8] contrast-[1.1]"
                  />
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                
                <div className="absolute top-4 left-0 right-0 px-6 flex justify-between items-center z-20">
                  <span className="text-[10px] text-white/70 font-bold">9:41</span>
                  <div className="flex space-x-1">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-6 right-6 z-20 space-y-2">
                   <div className="w-1/4 h-1 bg-[#D4AF37] rounded-full" />
                   <div className="w-full h-3 bg-white/10 rounded-full blur-[0.5px]" />
                   <div className="w-3/4 h-3 bg-white/10 rounded-full blur-[0.5px]" />
                </div>
              </div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#111418] rounded-b-2xl z-30" />
            </motion.div>
        </motion.div>
      </div>

      <motion.div 
        style={{ opacity: opacityFade }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-40 hidden md:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] mb-3 text-white/50">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-[#D4AF37] to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
