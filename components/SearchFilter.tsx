
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SearchFilter: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Boys', 'Girls', 'Co-living'];

  return (
    <div className="container mx-auto px-6 -mt-16 md:-mt-20 relative z-40">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-[#111418]/80 backdrop-blur-3xl rounded-[2.5rem] shadow-[0_40px_100px_rgba(0,0,0,0.6)] p-8 md:p-12 border border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-end">
          {/* Search Input */}
          <div className="flex flex-col space-y-4">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">Location</label>
            <div className="relative group">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-lg group-focus-within:scale-110 transition-transform">📍</span>
              <input 
                type="text" 
                placeholder="Search by city..." 
                className="w-full pl-14 pr-5 py-5 bg-white/5 border border-white/5 rounded-2xl focus:outline-none focus:border-[#D4AF37]/50 focus:bg-white/10 transition-all font-medium text-white placeholder:text-white/20"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-col space-y-4 lg:col-span-2">
            <label className="text-[10px] font-black uppercase tracking-[0.3em] text-[#D4AF37]">Find your community</label>
            <div className="flex space-x-3 p-2 bg-white/5 rounded-2xl border border-white/5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`flex-1 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    activeCategory === cat 
                    ? 'bg-[#D4AF37] text-[#05070A] shadow-[0_10px_30px_rgba(212,175,55,0.3)]' 
                    : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#D4AF37] text-[#05070A] py-5 rounded-2xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-[#D4AF37]/20 hover:bg-white transition-all text-xs"
          >
            Instant Explore
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
};

export default SearchFilter;
