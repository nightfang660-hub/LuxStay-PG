
import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import ScreensShowcase from './components/ScreensShowcase';
import UserCategories from './components/UserCategories';
import FeaturedPGs from './components/FeaturedPGs';
import Amenities from './components/Amenities';
import Testimonials from './components/Testimonials';
import MapSection from './components/MapSection';
import ContactForm from './components/ContactForm';
import DownloadCTA from './components/DownloadCTA';
import Footer from './components/Footer';

const App: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative w-full bg-white text-[#05070A]">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#D4AF37] origin-left z-[100]"
        style={{ scaleX }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <Features />
        <ScreensShowcase />
        <UserCategories />
        <FeaturedPGs />
        <Amenities />
        <Testimonials />
        <MapSection />
        <ContactForm />
        <DownloadCTA />
      </main>

      <Footer />

      {/* Sticky Mobile Download CTA */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] z-50">
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full bg-[#D4AF37] text-[#05070A] py-4 rounded-full font-bold shadow-2xl flex items-center justify-center space-x-2 border border-black/5"
        >
          <span className="text-xl">📲</span>
          <span>Find Your Luxury Stay</span>
        </motion.button>
      </div>
    </div>
  );
};

export default App;
