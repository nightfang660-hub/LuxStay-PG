
import React from 'react';
import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

const MapSection: React.FC = () => {
  return (
    <section id="location" className="relative py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6 relative z-10 text-center mb-24">
        <TextReveal as="h2" className="text-5xl md:text-6xl font-serif font-bold mb-8 text-[#05070A]">
          Stay <span className="text-[#D4AF37]">Closer</span> to Your World
        </TextReveal>
        <TextReveal as="p" delay={0.2} className="text-[#05070A]/60 text-xl max-w-3xl mx-auto font-medium">
          Strategically located across India's premier hubs. Experience the convenience of premium co-living exactly where you need it.
        </TextReveal>
      </div>

      <div className="relative h-[650px] w-full bg-[#F3F4F6] border-y border-black/10 shadow-[inset_0_2px_20px_rgba(0,0,0,0.05)]">
        {/* Mock Map Background - Increased Opacity for Visibility */}
        <div className="absolute inset-0 opacity-60 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2000&auto=format')] bg-cover bg-center grayscale contrast-125 brightness-105" />
        
        {/* Animated Route Line - More Pronounced */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <motion.path
            d="M200,500 Q400,100 800,400 T1400,300"
            fill="transparent"
            stroke="#D4AF37"
            strokeWidth="4"
            strokeDasharray="15 10"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />
        </svg>

        {/* Glowing Markers - Enhanced for Light Theme */}
        {[
          { top: '35%', left: '25%', label: 'Mumbai' },
          { top: '25%', left: '48%', label: 'Delhi/NCR' },
          { top: '60%', left: '40%', label: 'Pune' },
          { top: '70%', left: '65%', label: 'Bangalore' },
          { top: '50%', left: '80%', label: 'Hyderabad' },
          { top: '45%', left: '60%', label: 'Kolkata' },
        ].map((marker, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.15, type: 'spring', damping: 12 }}
            style={{ top: marker.top, left: marker.left }}
            className="absolute group z-20"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#D4AF37] blur-2xl rounded-full animate-pulse opacity-40" />
              {/* Dark border to pop against the map texture */}
              <div className="relative w-7 h-7 bg-[#D4AF37] rounded-full border-[3px] border-[#05070A] shadow-xl cursor-pointer transform group-hover:scale-125 transition-transform" />
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 bg-[#05070A] text-white text-[10px] font-black uppercase tracking-widest px-5 py-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap shadow-2xl scale-75 group-hover:scale-100">
                {marker.label}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Cinematic Vignette - Refined for clarity */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white/90" />
        <div className="absolute inset-y-0 left-0 w-64 bg-gradient-to-r from-white/80 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-64 bg-gradient-to-l from-white/80 to-transparent" />
      </div>

      <div className="container mx-auto px-6 mt-20 text-center">
        <motion.button 
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#05070A] text-[#D4AF37] px-12 py-5 rounded-2xl font-black uppercase tracking-[0.25em] text-[10px] hover:bg-[#D4AF37] hover:text-[#05070A] transition-all shadow-2xl shadow-black/10"
        >
          View Full Interactive Map
        </motion.button>
      </div>
    </section>
  );
};

export default MapSection;
