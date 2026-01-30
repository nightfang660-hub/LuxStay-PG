
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TextReveal from './TextReveal';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for reaching out. Our luxury consultants will contact you shortly.');
  };

  return (
    <section id="contact" className="py-40 bg-[#F9F9FB] relative overflow-hidden">
      {/* Decorative subtle texture or lines */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-black/10 to-transparent" />
      
      {/* Dynamic light orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37]/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 md:mb-24">
            <TextReveal className="text-[#D4AF37] font-black uppercase tracking-[0.6em] text-[10px] mb-8">
              Inquiry Desk
            </TextReveal>
            <TextReveal as="h2" delay={0.2} className="text-6xl md:text-7xl font-serif font-bold text-[#05070A] mb-10 leading-tight">
              Connect with <span className="italic text-[#D4AF37]">Excellence</span>
            </TextReveal>
            <TextReveal as="p" delay={0.3} className="text-[#05070A]/50 text-xl md:text-2xl font-medium max-w-2xl mx-auto">
              Ready to elevate your living experience? <br/>Our luxury consultants are here to curate your stay.
            </TextReveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white p-10 md:p-20 rounded-[4rem] border border-black/[0.08] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.08)]"
          >
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
              <div className="space-y-5">
                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D4AF37] ml-2">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="E.g. Alexander Pierce"
                  className="w-full bg-[#F3F4F6]/50 border border-black/[0.08] rounded-2xl px-8 py-6 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-all text-[#05070A] placeholder:text-black/30 font-semibold"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-5">
                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D4AF37] ml-2">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="alexander@luxury.com"
                  className="w-full bg-[#F3F4F6]/50 border border-black/[0.08] rounded-2xl px-8 py-6 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-all text-[#05070A] placeholder:text-black/30 font-semibold"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="space-y-5">
                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D4AF37] ml-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 99999 00000"
                  className="w-full bg-[#F3F4F6]/50 border border-black/[0.08] rounded-2xl px-8 py-6 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-all text-[#05070A] placeholder:text-black/30 font-semibold"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>

              <div className="space-y-5">
                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D4AF37] ml-2">Preferred Category</label>
                <div className="relative">
                  <select 
                    className="w-full bg-[#F3F4F6]/50 border border-black/[0.08] rounded-2xl px-8 py-6 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-all text-[#05070A] appearance-none cursor-pointer font-semibold"
                  >
                    <option className="bg-white">Co-living Luxury</option>
                    <option className="bg-white">Boys Exclusive</option>
                    <option className="bg-white">Girls Premium</option>
                  </select>
                  <span className="absolute right-6 top-1/2 -translate-y-1/2 text-[#D4AF37] pointer-events-none">▼</span>
                </div>
              </div>

              <div className="md:col-span-2 space-y-5">
                <label className="text-[11px] font-black uppercase tracking-[0.4em] text-[#D4AF37] ml-2">Requirements / Message</label>
                <textarea
                  rows={5}
                  placeholder="Share your specific preferences..."
                  className="w-full bg-[#F3F4F6]/50 border border-black/[0.08] rounded-[2.5rem] px-8 py-7 focus:outline-none focus:border-[#D4AF37] focus:bg-white transition-all text-[#05070A] placeholder:text-black/30 resize-none font-semibold"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <div className="md:col-span-2 pt-8">
                <motion.button
                  whileHover={{ scale: 1.02, backgroundColor: '#05070A', color: '#D4AF37' }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-[#D4AF37] text-[#05070A] py-7 rounded-[2rem] font-black uppercase tracking-[0.4em] shadow-[0_25px_50px_-12px_rgba(212,175,55,0.4)] hover:shadow-black/20 transition-all text-sm"
                >
                  Submit Inquiry
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
