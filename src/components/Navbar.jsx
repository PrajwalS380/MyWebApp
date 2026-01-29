import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Rocket, Menu, X } from 'lucide-react';
import sumanixLogo from '../assets/sumanix-logo.png';

import { useLenis } from 'lenis/react';

const Navbar = () => {
  const lenis = useLenis();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      if (window.scrollY > 50) setIsExpanded(false);
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Initial check
    handleResize();

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsExpanded(false);
    if (href === '#') {
      lenis?.scrollTo(0);
    } else {
      lenis?.scrollTo(href);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <motion.div
      className="fixed top-4 md:top-8 left-0 right-0 z-[500] flex justify-center pointer-events-none"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <motion.div
        layout
        onHoverStart={() => setIsExpanded(true)}
        onHoverEnd={() => !isScrolled && setIsExpanded(false)}
        className={`pointer-events-auto bg-slate-950/90 backdrop-blur-xl border border-white/10 rounded-[2rem] flex items-center shadow-[0_8px_32px_0_rgba(0,0,0,0.36)] overflow-hidden transition-all duration-500 ease-[0.23,1,0.32,1] ${isExpanded ? 'flex-col md:flex-row px-6 py-6 md:px-8 md:py-4 gap-6 md:gap-12' : 'flex-row px-2 py-2 gap-2'
          }`}
      >
        {/* Logo / Home Icon */}
        <div
          className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0 cursor-pointer overflow-hidden"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? <X className="text-white w-5 h-5" /> : (
            <img src={sumanixLogo} alt="SuManix" className="w-full h-full object-cover" />
          )}
        </div>

        {/* Navigation Links - ONLY Visible when expanded or at top (Desktop only) */}
        <AnimatePresence>
          {(isExpanded || (!isScrolled && !isMobile)) && (
            <motion.div
              initial={{ opacity: 0, width: 0, height: 0 }}
              animate={{ opacity: 1, width: 'auto', height: 'auto' }}
              exit={{ opacity: 0, width: 0, height: 0 }}
              className="flex flex-col md:flex-row items-center gap-4 md:gap-8 overflow-hidden whitespace-nowrap"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm md:text-xs font-bold uppercase tracking-[0.2em] text-slate-300 hover:text-white hover:scale-105 transition-all py-1 md:py-0"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Button */}
        <AnimatePresence>
          {(isExpanded || !isScrolled) && (
            <motion.a
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              href="https://calendly.com/sumanixtechnologies/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-black px-4 py-2 md:px-6 md:py-2 rounded-full text-xs font-black uppercase tracking-widest hover:bg-cyan-400 transition-colors shrink-0 whitespace-nowrap"
            >
              Get a Quote
            </motion.a>
          )}
        </AnimatePresence>

        {/* Minimal Indicator when collapsed */}
        {(!isExpanded && (isScrolled || isMobile)) && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 'auto', opacity: 1 }}
            className="px-2 font-black text-xs tracking-widest text-white/50 cursor-pointer"
            onClick={() => setIsExpanded(true)}
          >
            MENU
          </motion.div>
        )}

      </motion.div>
    </motion.div>
  );
};

export default Navbar;
