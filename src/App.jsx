import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import BackgroundGlow from './components/BackgroundGlow';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Services from './components/Services';
import CodingProfiles from './components/CodingProfiles';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [cursorHovered, setCursorHovered] = useState(false);

  // Entrance Loader Simulation
  useEffect(() => {
    if (loadingProgress < 100) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          const next = prev + Math.floor(Math.random() * 12) + 4;
          return next > 100 ? 100 : next;
        });
      }, 75);
      return () => clearInterval(interval);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 350);
      return () => clearTimeout(timer);
    }
  }, [loadingProgress]);

  // Track Mouse Move for custom cursor
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleHoverStart = () => setCursorHovered(true);
    const handleHoverEnd = () => setCursorHovered(false);

    window.addEventListener('mousemove', handleMouseMove);

    // Dynamic cursor scaling triggers
    const refreshListeners = () => {
      const interactives = document.querySelectorAll('a, button, input, textarea, [role="button"], .group');
      interactives.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };

    // Delay briefly to allow components to mount
    const timer = setTimeout(refreshListeners, 2000);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, [loading]);

  return (
    <>
      {/* 1. Cinematic Loading Screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] text-white"
          >
            {/* Ambient behind loader */}
            <div className="absolute w-80 h-80 rounded-full bg-accent-purple/10 filter blur-[90px] animate-pulse-slow" />

            <div className="z-10 text-center space-y-6">
              {/* Animated Logo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-accent-purple to-accent-blue flex items-center justify-center font-bold text-2xl shadow-[0_0_30px_rgba(127,90,240,0.3)]"
              >
                AM
              </motion.div>
              
              <div className="space-y-2">
                <h2 className="font-grotesk text-sm font-semibold tracking-widest text-[#B3B3B3] uppercase">
                  SYSTEM INITIALIZATION
                </h2>
                <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden mx-auto relative border border-white/5">
                  <motion.div
                    className="h-full bg-gradient-to-r from-accent-purple to-accent-blue"
                    style={{ width: `${loadingProgress}%` }}
                  />
                </div>
                <p className="font-mono-code text-[10px] text-accent-blue tracking-wide">
                  {loadingProgress}% CONNECTED
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Interactive Custom Cursor (Desktop Only) */}
      <div className="hidden lg:block">
        {/* Core Dot */}
        <div
          className="fixed w-2 h-2 rounded-full bg-accent-blue pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
            boxShadow: '0 0 10px rgba(0, 209, 255, 0.8)'
          }}
        />
        {/* Outer Ring */}
        <div
          className={`fixed rounded-full border border-accent-purple pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out ${
            cursorHovered 
              ? 'w-12 h-12 bg-accent-purple/10 border-accent-blue/80 scale-110 shadow-[0_0_15px_rgba(0,209,255,0.25)]' 
              : 'w-7 h-7 border-accent-purple/60'
          }`}
          style={{
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />
      </div>

      {/* 3. Main Portfolio Layout */}
      {!loading && (
        <div className="relative min-h-screen bg-[#050505] antialiased">
          
          {/* Background Canvas Particles and ambient lights */}
          <BackgroundGlow />

          {/* Sticky header */}
          <Navbar />

          {/* Core Page Contents */}
          <main className="max-w-7xl mx-auto relative z-10">
            <Hero />
            <About />
            <TechStack />
            <Projects />
            <Journey />
            <Services />
            <CodingProfiles />
            <Testimonials />
            <Contact />
          </main>

          {/* Footer content */}
          <Footer />

        </div>
      )}
    </>
  );
}
