
import React from 'react';

const Footer: React.FC = () => {
  const safeScrollTo = (id: string) => {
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

  const socialLinks = [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/suresh-peddinti-5b6941232',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'X',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-8.74h-2.94v-3.403h2.94v-2.511c0-2.915 1.782-4.502 4.378-4.502 1.243 0 2.312.092 2.623.134v3.041h-1.799c-1.414 0-1.688.672-1.688 1.658v2.171h3.366l-.438 3.403h-2.928v8.741h6.066c.732 0 1.325-.593 1.325-1.325v-21.351c0-.732-.593-1.325-1.325-1.325z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#050B1A] py-16 md:py-24 border-t border-white/5 text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-16 md:mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div 
              className="flex items-center space-x-2 mb-8 cursor-pointer group w-fit"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-8 h-8 bg-[#D4AF37] rounded-lg rotate-45 flex items-center justify-center transition-transform group-hover:rotate-90">
                <span className="text-[#0A1128] -rotate-45 group-hover:-rotate-90 transition-transform font-bold text-lg">L</span>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">LuxStay</span>
            </div>
            <p className="text-[#F8F5F0]/50 leading-relaxed mb-10 max-w-sm">
              Redefining co-living with luxury, safety, and community. Experience the future of urban stays, designed for the modern professional.
            </p>
            <div className="flex space-x-5">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-12 h-12 rounded-2xl border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#D4AF37] hover:text-[#0A1128] hover:border-[#D4AF37] hover:scale-110 transition-all cursor-pointer shadow-lg active:scale-95"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#D4AF37] mb-10">Contact Details</h4>
            <ul className="space-y-6 text-[#F8F5F0]/60 text-sm">
              <li className="flex items-start">
                <span className="mr-4 text-[#D4AF37] text-lg">📧</span>
                <a href="mailto:sureshpeddinti221@gmail.com" className="hover:text-white transition-colors">sureshpeddinti221@gmail.com</a>
              </li>
              <li className="flex items-start">
                <span className="mr-4 text-[#D4AF37] text-lg">📞</span>
                <a href="tel:+919618344086" className="hover:text-white transition-colors">+91 9618344086</a>
              </li>
              <li className="flex items-start">
                <span className="mr-4 text-[#D4AF37] text-lg">📍</span>
                <span className="leading-relaxed">Gallery milinium plaza upperpally chintalmate road Rangareddy Hyderbad 500048</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#D4AF37] mb-10">Navigation</h4>
            <ul className="space-y-5 text-[#F8F5F0]/60 text-sm font-medium">
              <li><button onClick={() => safeScrollTo('hero')} className="hover:text-white hover:translate-x-2 transition-all">Back to Top</button></li>
              <li><button onClick={() => safeScrollTo('properties')} className="hover:text-white hover:translate-x-2 transition-all">Featured Stays</button></li>
              <li><button onClick={() => safeScrollTo('features')} className="hover:text-white hover:translate-x-2 transition-all">Our Process</button></li>
              <li><button onClick={() => safeScrollTo('download')} className="hover:text-white hover:translate-x-2 transition-all">Get App</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.4em] text-[#D4AF37] mb-10">Legal & Support</h4>
            <ul className="space-y-5 text-[#F8F5F0]/60 text-sm font-medium">
              <li><button className="hover:text-white hover:translate-x-2 transition-all">Terms of Use</button></li>
              <li><button className="hover:text-white hover:translate-x-2 transition-all">Privacy Policy</button></li>
              <li><button className="hover:text-white hover:translate-x-2 transition-all">Cookies Policy</button></li>
              <li><button className="hover:text-white hover:translate-x-2 transition-all">Trust & Safety</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] md:text-xs text-[#F8F5F0]/30 tracking-widest font-black uppercase">
          <p className="mb-4 md:mb-0">© 2024 LuxStay Living Technologies. All rights reserved.</p>
          <div className="flex space-x-8">
            <span className="flex items-center"><span className="mr-2 text-sm opacity-60">🇮🇳</span> Designed in India</span>
            <span className="flex items-center"><span className="mr-2 text-sm opacity-60">🌍</span> Globally Accessible</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
