import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useScrollY } from '../hooks/useAnimations';
import { NAV_LINKS } from '../data/constants';

import logo from '../public/logo.png';

export default function Navbar() {
  const scrollY = useScrollY();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isScrolled = scrollY > 50;

  const scrollToContact = () => {
    if (window.lenis) {
      window.lenis.scrollTo('#contact');
    } else {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo(href);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled ? 'glass-nav border-white/10 py-4 shadow-2xl' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo & Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 group cursor-pointer"
          onClick={() => window.lenis ? window.lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative">
            <img 
              src={logo} 
              alt="Dương Hòa Villas Logo" 
              className="w-10 h-10 md:w-12 md:h-12 object-contain brightness-110 rounded-full"
            />
            <div className="absolute inset-0 bg-wood-400/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          
          <div className="flex flex-col items-start gap-0">
            <span className="font-display text-xl md:text-2xl tracking-[0.2em] text-wood-50 leading-none font-light">DƯƠNG HÒA</span>
            <span className="font-body text-[9px] md:text-[10px] tracking-[0.4em] text-wood-400 mt-1 uppercase">Villas & Resort</span>
          </div>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i + 0.2 }}
              className="text-wood-50/80 hover:text-wood-400 font-body text-sm tracking-widest transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-wood-400 transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToContact}
            className="bg-wood-400 hover:bg-wood-500 text-white px-7 py-3 rounded-full text-[10px] tracking-[0.2em] font-body transition-all gold-glow uppercase shadow-lg shadow-wood-400/20"
          >
            ĐẶT LỊCH THAM QUAN
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-wood-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-wood-900 border-t border-wood-800 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.name}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-wood-50 text-2xl font-display tracking-widest hover:text-wood-400 transition-colors text-left"
                >
                  {link.name}
                </button>
              ))}
              <button
                onClick={scrollToContact}
                className="bg-wood-400 text-white py-4 rounded-full font-body tracking-[0.2em] text-xs uppercase gold-glow"
              >
                ĐẶT LỊCH THAM QUAN
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
