
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['features', 'community', 'properties', 'amenities', 'location', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
      else if (window.scrollY < 100) setActiveSection('');
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', id: 'features' },
    { name: 'Community', id: 'community' },
    { name: 'Properties', id: 'properties' },
    { name: 'Amenities', id: 'amenities' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-700 py-4 md:py-5 px-6 md:px-12 flex items-center justify-between ${
          isScrolled || isMobileMenuOpen ? 'bg-[#05070A]/90 backdrop-blur-2xl shadow-2xl border-b border-white/5' : 'bg-transparent'
        }`}
      >
        <div 
          className="flex items-center space-x-3 group cursor-pointer" 
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setIsMobileMenuOpen(false);
          }}
        >
          <div className="w-9 h-9 md:w-10 md:h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] rounded-xl md:rounded-2xl rotate-45 flex items-center justify-center shadow-xl group-hover:rotate-90 transition-transform duration-700">
            <span className="text-white -rotate-45 group-hover:-rotate-90 transition-transform font-black text-lg md:text-xl">L</span>
          </div>
          <span className="text-2xl md:text-3xl font-serif font-bold tracking-tighter text-white">LuxStay</span>
        </div>

        <div className="hidden lg:flex items-center space-x-12 text-[11px] uppercase tracking-[0.4em] font-black">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => scrollToSection(link.id)}
              className={`transition-all duration-500 relative py-2 focus:outline-none ${
                activeSection === link.id ? 'text-[#D4AF37] tracking-[0.5em]' : 'text-white/40 hover:text-[#D4AF37] hover:tracking-[0.5em]'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.div 
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D4AF37] rounded-full shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('download')}
            className="hidden md:block bg-[#D4AF37] text-[#05070A] px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white transition-all duration-500 shadow-xl shadow-[#D4AF37]/20"
          >
            Get The App
          </motion.button>

          <button 
            className="lg:hidden text-white p-2 focus:outline-none z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-current transition-all duration-300 origin-left ${isMobileMenuOpen ? 'rotate-45 translate-x-1' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-x-0' : ''}`} />
              <span className={`w-full h-0.5 bg-current transition-all duration-300 origin-left ${isMobileMenuOpen ? '-rotate-45 translate-x-1' : ''}`} />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[55] bg-[#05070A] flex flex-col items-center justify-center p-12 lg:hidden"
          >
            <div className="flex flex-col space-y-10 text-center w-full">
              {navLinks.map((link, idx) => (
                <motion.button
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-4xl font-serif font-bold ${activeSection === link.id ? 'text-[#D4AF37]' : 'text-white'}`}
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
