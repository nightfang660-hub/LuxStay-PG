
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_PGS } from '../constants';
import { PGItem } from '../types';
import TextReveal from './TextReveal';

const categoryStyles: Record<string, { bg: string, text: string, border: string }> = {
  'Boys': { bg: 'bg-blue-600/20', text: 'text-blue-400', border: 'border-blue-500/30' },
  'Girls': { bg: 'bg-pink-600/20', text: 'text-pink-400', border: 'border-pink-500/30' },
  'Co-living': { bg: 'bg-emerald-600/20', text: 'text-emerald-400', border: 'border-emerald-500/30' },
};

const PGCard: React.FC<{ pg: PGItem; index: number }> = ({ pg, index }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isHovered && pg.images.length > 1) {
      interval = setInterval(() => {
        setCurrentImageIndex((prev) => (prev + 1) % pg.images.length);
      }, 2000);
    } else {
      setCurrentImageIndex(0);
    }
    return () => clearInterval(interval);
  }, [isHovered, pg.images.length]);

  const style = categoryStyles[pg.category];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative w-full"
    >
      <motion.div 
        whileHover={{ 
          y: -15, 
          boxShadow: "0 50px 100px -20px rgba(0,0,0,0.8)",
          scale: 1.02
        }}
        className="relative overflow-hidden rounded-[3rem] aspect-[4/5] mb-10 bg-[#111418] border border-white/5 transition-all duration-1000 shadow-2xl"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            src={pg.images[currentImageIndex]}
            alt={pg.name}
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: isHovered ? 1.1 : 1.15 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
          />
        </AnimatePresence>

        <div className="absolute top-8 right-8 z-30">
          <span className={`text-[9px] font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full shadow-2xl backdrop-blur-xl border ${style.bg} ${style.text} ${style.border}`}>
            {pg.category}
          </span>
        </div>

        <div className="absolute top-8 left-8 z-30">
          <span className="bg-white/10 backdrop-blur-xl text-white text-[9px] font-black uppercase tracking-[0.3em] px-5 py-2.5 rounded-full shadow-2xl border border-white/10">
            {pg.tag}
          </span>
        </div>

        <div className="absolute bottom-10 right-10 z-30">
          <div className="bg-[#D4AF37] text-[#05070A] w-16 h-16 rounded-[1.5rem] flex items-center justify-center font-black text-xl shadow-2xl border border-white/20">
            {pg.rating}
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-2.5 z-30">
          {pg.images.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-700 ${i === currentImageIndex ? 'w-10 bg-[#D4AF37]' : 'w-1.5 bg-white/20'}`}
            />
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-[#05070A] via-transparent to-transparent opacity-90" />
      </motion.div>
      
      <div className="flex justify-between items-start px-6">
        <div>
          <h4 className="text-3xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-all duration-500 transform group-hover:-translate-y-1">{pg.name}</h4>
          <p className="text-white/40 flex items-center text-sm font-bold mt-4 tracking-wide">
            <span className="mr-3 text-[#D4AF37]">📍</span> {pg.location}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[#D4AF37] font-black text-4xl tracking-tighter drop-shadow-lg">{pg.price}</p>
          <p className="text-[9px] text-white/20 uppercase tracking-[0.4em] font-black mt-3">Monthly</p>
        </div>
      </div>
    </motion.div>
  );
};

const FeaturedPGs: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPGs = useMemo(() => {
    return FEATURED_PGS.filter((pg) => {
      const query = searchQuery.toLowerCase();
      return (
        pg.name.toLowerCase().includes(query) ||
        pg.location.toLowerCase().includes(query) ||
        pg.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery]);

  return (
    <section id="properties" className="py-32 bg-[#05070A] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-end mb-16">
          <div className="mb-12 lg:mb-0">
            <TextReveal className="text-[#D4AF37] font-black uppercase tracking-[0.5em] text-[10px] mb-6">
              Exclusive Portfolio
            </TextReveal>
            <TextReveal as="h3" delay={0.2} className="text-6xl md:text-8xl font-serif font-bold leading-[1] tracking-tight">
              Crafting Your <br />
              <span className="italic text-white/20">Legacy Stay</span>
            </TextReveal>
          </div>
          
          <div className="w-full lg:w-1/3 group">
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl opacity-50 group-focus-within:opacity-100 group-focus-within:text-[#D4AF37] transition-all">🔍</span>
              <input 
                type="text" 
                placeholder="Search location, category or PG name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-6 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white/10 transition-all font-medium text-white placeholder:text-white/20 text-sm md:text-base shadow-2xl"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors text-xl"
                >
                  ✕
                </button>
              )}
            </div>
            <p className="mt-3 text-[9px] uppercase tracking-widest text-[#D4AF37] opacity-60 font-black">
              Showing {filteredPGs.length} Luxury Stays
            </p>
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 md:gap-20"
        >
          <AnimatePresence>
            {filteredPGs.map((pg, index) => (
              <PGCard key={pg.id} pg={pg} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredPGs.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center"
          >
            <div className="text-6xl mb-6 opacity-20">🏰</div>
            <h4 className="text-2xl font-serif font-bold text-white/40">No stays match your criteria.</h4>
            <p className="text-white/20 mt-2">Try searching for 'Bangalore', 'Girls', or 'Elite'.</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-8 text-[#D4AF37] font-black uppercase tracking-widest border-b border-[#D4AF37]"
            >
              Reset Search
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default FeaturedPGs;
