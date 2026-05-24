import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, FileCode2, Cpu, Smartphone } from 'lucide-react';
import confetti from 'canvas-confetti';

const roles = ["Android Developer", "Full Stack Java Developer", "AI Enthusiast"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = roles[roleIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Pause at full text
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }

      setTypingSpeed(isDeleting ? 50 : 100);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const handleDownloadResume = () => {
    // Blast confetti!
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#7F5AF0', '#00D1FF', '#A855F7']
    });
    
    // Trigger download of a mock PDF
    const content = `Arnav Maitrey - Android & Full Stack Developer Resume`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Arnav_Maitrey_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.querySelector('#projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Badge Container variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const badgeVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-24 pb-16 overflow-hidden px-6">
      
      {/* Interactive mouse light background effect */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] rounded-full bg-accent-purple/5 filter blur-[100px] animate-pulse-slow absolute" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        
        {/* Left Side: Cinematic Typography Details */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border-accent-purple/20 bg-accent-purple/5 text-xs font-semibold tracking-wide text-[#FFFFFF] mb-6 shadow-[0_0_15px_rgba(127,90,240,0.1)]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
            <span className="font-poppins uppercase tracking-widest text-[10px]">
              Android Developer • Java Full Stack • AI Specialist
            </span>
          </motion.div>

          {/* Main Cinematic Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-grotesk text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-white"
          >
            Building Modern <br />
            <span className="bg-gradient-to-r from-accent-purple via-accent-violet to-accent-blue bg-clip-text text-transparent text-glow-purple">
              Android & Full Stack
            </span> <br />
            Experiences.
          </motion.h1>

          {/* Typing Role Loop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-8 font-poppins text-lg font-semibold text-[#B3B3B3] mb-6"
          >
            I am a <span className="text-accent-blue border-r-2 border-accent-blue/80 pr-1 animate-pulse">{currentText}</span>
          </motion.div>

          {/* Detailed Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-inter text-sm md:text-base text-[#B3B3B3] leading-relaxed max-w-xl mb-10"
          >
            I'm <strong className="text-white font-medium">Arnav Maitrey</strong>, a student at <span className="text-white border-b border-accent-purple/40 pb-0.5">Galgotias University</span> pursuing B.Tech CSE with AI specialization. Dedicated to engineering high-performance mobile software, responsive enterprise Java applications, and seamless AI integrations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="relative group overflow-hidden px-8 py-3.5 rounded-full font-poppins text-sm font-semibold tracking-wide text-black bg-white hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.35)] flex items-center justify-center gap-1.5"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Explore Projects <Briefcase size={16} />
              </span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-[#050505] border border-white/20 transition-transform duration-500 rounded-full" />
            </a>

            <button
              onClick={handleDownloadResume}
              className="relative group overflow-hidden px-8 py-3.5 rounded-full font-poppins text-sm font-semibold tracking-wide border border-white/10 text-white bg-white/5 hover:bg-white/10 transition-all duration-300 hover:border-accent-purple hover:shadow-[0_0_20px_rgba(127,90,240,0.2)] hover:scale-105 flex items-center justify-center gap-1.5"
            >
              Get Resume <FileCode2 size={16} className="text-accent-purple group-hover:rotate-12 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right Side: Floating Tech Cards Visualizer */}
        <div className="lg:col-span-5 relative flex items-center justify-center h-[420px]">
          
          {/* Central Glow Core */}
          <div className="absolute w-64 h-64 rounded-full bg-accent-blue/10 filter blur-[80px]" />

          {/* Floating Badges */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative w-full h-full"
          >
            {/* Java Card */}
            <motion.div
              variants={badgeVariants}
              className="absolute top-[10%] left-[10%] glass-panel border-white/10 p-4 rounded-2xl flex items-center gap-3 w-44 hover:border-orange-500/30 hover:shadow-[0_0_20px_rgba(248,144,32,0.15)] animate-float cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 font-bold">
                ☕
              </div>
              <div>
                <h4 className="font-poppins text-xs font-bold text-white">Java</h4>
                <p className="font-inter text-[9px] text-[#B3B3B3]">Spring & OOP</p>
              </div>
            </motion.div>

            {/* Android Card */}
            <motion.div
              variants={badgeVariants}
              className="absolute top-[45%] right-[5%] glass-panel border-white/10 p-4 rounded-2xl flex items-center gap-3 w-48 hover:border-green-500/30 hover:shadow-[0_0_20px_rgba(34,197,94,0.15)] animate-float-slow cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
                <Smartphone size={20} />
              </div>
              <div>
                <h4 className="font-poppins text-xs font-bold text-white">Android Studio</h4>
                <p className="font-inter text-[9px] text-[#B3B3B3]">Kotlin & XML UI</p>
              </div>
            </motion.div>

            {/* Spring Boot Card */}
            <motion.div
              variants={badgeVariants}
              className="absolute bottom-[10%] left-[20%] glass-panel border-white/10 p-4 rounded-2xl flex items-center gap-3 w-48 hover:border-green-400/30 hover:shadow-[0_0_20px_rgba(74,222,128,0.15)] animate-float cursor-default"
            >
              <div className="w-10 h-10 rounded-xl bg-green-400/10 flex items-center justify-center text-green-400 font-bold">
                🍃
              </div>
              <div>
                <h4 className="font-poppins text-xs font-bold text-white">Spring Boot</h4>
                <p className="font-inter text-[9px] text-[#B3B3B3]">RESTful Web APIs</p>
              </div>
            </motion.div>

            {/* React Card */}
            <motion.div
              variants={badgeVariants}
              className="absolute top-[20%] right-[15%] glass-panel border-white/10 p-3 rounded-2xl flex items-center gap-2.5 w-40 hover:border-cyan-400/30 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] animate-float-slow cursor-default"
            >
              <div className="w-9 h-9 rounded-xl bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                <Cpu size={18} />
              </div>
              <div>
                <h4 className="font-poppins text-xs font-bold text-white">React.js</h4>
                <p className="font-inter text-[9px] text-[#B3B3B3]">Tailwind v4</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer z-10 opacity-70 hover:opacity-100 transition-opacity">
        <span className="font-poppins uppercase tracking-widest text-[9px] text-white">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border border-white/30 flex items-start justify-center p-1"
        >
          <div className="w-1 h-2 rounded-full bg-accent-blue" />
        </motion.div>
      </div>
    </section>
  );
}
