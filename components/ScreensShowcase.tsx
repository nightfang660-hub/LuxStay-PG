
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

const screens = [
  {
    title: "Discover Nearby",
    desc: "Use our intuitive map to find PGs near your college or office.",
    image: "https://images.unsplash.com/photo-1542662565-7e4b66bae529?w=800&auto=format"
  },
  {
    title: "Detailed Insights",
    desc: "View high-res photos, list of amenities, and genuine reviews.",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format"
  },
  {
    title: "Seamless Booking",
    desc: "Secure your stay with digital documentation and easy payments.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format"
  }
];

const ScreensShowcase: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={containerRef} className="py-24 md:py-40 bg-[#05070A] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-start justify-between">
          <div className="lg:w-1/2 space-y-40 md:space-y-64 mb-20 lg:mb-0 pb-[30vh]">
            {screens.map((screen, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-150px" }}
                transition={{ duration: 0.8 }}
                className="max-w-md"
              >
                <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6 text-white">{screen.title}</h3>
                <p className="text-lg md:text-xl text-white/50 leading-relaxed font-medium">
                  {screen.desc}
                </p>
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="mt-8 flex items-center space-x-3 text-[#D4AF37] text-xs font-black tracking-[0.3em] cursor-pointer group"
                >
                  <span>LEARN MORE</span>
                  <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <div className="lg:w-1/2 flex justify-center sticky top-24 md:top-32 h-fit">
            <motion.div 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ duration: 1 }}
               className="relative w-72 md:w-80 aspect-[9/19.5] bg-[#05070A] rounded-[3.5rem] border-[10px] md:border-[12px] border-[#111418] shadow-[0_60px_120px_-20px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="absolute top-0 w-full h-8 bg-[#05070A] z-30 flex justify-center items-center">
                <div className="w-16 h-4 bg-[#111418] rounded-full" />
              </div>
              
              <div className="relative w-full h-full overflow-hidden bg-black">
                {screens.map((screen, idx) => (
                  <ScreenLayer 
                    key={idx} 
                    image={screen.image} 
                    index={idx} 
                    progress={scrollYProgress} 
                  />
                ))}
              </div>
              
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/20 rounded-full z-30" />
            </motion.div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-[#D4AF37]/5 blur-[120px] -z-10 rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

const ScreenLayer: React.FC<{ image: string; index: number; progress: MotionValue<number> }> = ({ image, index, progress }) => {
  // We use the scoped progress from the container scroll
  const step = 1 / screens.length;
  const start = index * step;
  const end = (index + 1) * step;
  
  const opacity = useTransform(
    progress, 
    [start, start + 0.1, end - 0.1, end], 
    [0, 1, 1, 0]
  );
  
  const scale = useTransform(
    progress, 
    [start, start + 0.1, end], 
    [1.05, 1, 0.95]
  );

  return (
    <motion.img 
      src={image} 
      alt="Preview"
      className="absolute inset-0 w-full h-full object-cover"
      style={{ opacity, scale }}
    />
  );
};

export default ScreensShowcase;
