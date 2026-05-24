import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#journey' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Background scroll blur opacity adjust
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Active Section Tracking via Intersection Observer
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the sweet spot of viewport
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          if (id) setActiveSection(id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe sections
    const sections = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetEl = document.querySelector(href);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-4 ${
          scrolled 
            ? 'bg-black/40 backdrop-blur-xl border-b border-white/5 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo / Brand */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')} 
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-blue flex items-center justify-center font-bold text-white shadow-lg shadow-accent-purple/20 group-hover:scale-105 transition-transform">
              AM
            </div>
            <span className="font-grotesk font-bold text-lg tracking-wider bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent group-hover:to-white transition-all">
              ARNAV<span className="text-accent-blue">.M</span>
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5 glass-panel px-4 py-1.5 rounded-full border-white/5 bg-black/30">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-4 py-1.5 rounded-full font-poppins text-xs font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-[#B3B3B3] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-white/5 rounded-full active-nav-line"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      style={{ height: 'auto', background: 'transparent' }}
                    >
                      <div className="absolute bottom-0 left-2 right-2 active-nav-line rounded-full" />
                    </motion.div>
                  )}
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Hire Me CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="relative group overflow-hidden px-5 py-2.5 rounded-full font-poppins text-xs font-semibold tracking-wide border border-accent-purple/40 text-white bg-accent-purple/10 transition-all duration-300 hover:border-accent-blue/80 hover:shadow-[0_0_20px_rgba(0,209,255,0.25)] hover:scale-105"
            >
              <span className="relative z-10 flex items-center gap-1">
                Hire Me <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-accent-purple/20 to-accent-blue/20 transition-transform duration-500" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 md:hidden px-6 pb-6"
          >
            <div className="glass-panel rounded-2xl border-white/10 bg-[#0c0c0e]/95 p-6 flex flex-col gap-4 shadow-2xl">
              <div className="flex flex-col gap-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href.substring(1);
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.href)}
                      className={`px-4 py-3 rounded-xl font-poppins text-sm font-medium transition-colors ${
                        isActive 
                          ? 'bg-accent-purple/10 text-white border-l-2 border-accent-purple' 
                          : 'text-[#B3B3B3] hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.name}
                    </a>
                  );
                })}
              </div>
              
              <hr className="border-white/10" />

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl bg-gradient-to-r from-accent-purple to-accent-blue text-white font-poppins text-sm font-semibold hover:shadow-[0_0_20px_rgba(127,90,240,0.3)] transition-all active:scale-95"
              >
                Hire Me <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
