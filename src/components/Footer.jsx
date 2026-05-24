import React from 'react';
import { ArrowUp } from 'lucide-react';

const GithubIcon = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/5 bg-[#070709] py-12 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">
        
        {/* Left Side: Brand Logo */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
          <div className="flex items-center gap-2">
            <div className="w-7.5 h-7.5 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-blue flex items-center justify-center font-bold text-xs text-white">
              AM
            </div>
            <span className="font-grotesk font-bold tracking-wider text-white">
              ARNAV<span className="text-accent-blue">.M</span>
            </span>
          </div>
          <p className="font-inter text-[10px] text-[#B3B3B3]">
            B.Tech CSE with AI Specialization student.
          </p>
        </div>

        {/* Middle: Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 font-poppins text-xs text-[#B3B3B3]">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#skills" className="hover:text-white transition-colors">Skills</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#journey" className="hover:text-white transition-colors">Experience</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>

        {/* Right Side: Back to top / Social Shortcut */}
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <a
              href="https://github.com/arnavmaitrey"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-[#B3B3B3] hover:text-white hover:border-accent-purple transition-all"
            >
              <GithubIcon size={14} />
            </a>
            <a
              href="https://linkedin.com/in/arnavmaitrey"
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-[#B3B3B3] hover:text-white hover:border-accent-blue transition-all"
            >
              <LinkedinIcon size={14} />
            </a>
          </div>

          <button
            onClick={handleScrollToTop}
            className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 flex items-center justify-center text-[#B3B3B3] hover:text-white hover:border-accent-blue hover:shadow-[0_0_10px_rgba(0,209,255,0.15)] transition-all cursor-pointer"
          >
            <ArrowUp size={14} />
          </button>
        </div>

      </div>

      {/* Credit line */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-inter text-[10px] text-[#B3B3B3]">
          &copy; {new Date().getFullYear()} Arnav Maitrey. All rights reserved.
        </p>
        <p className="font-inter text-[10px] text-[#B3B3B3] flex items-center gap-1">
          Designed & Developed by <strong className="text-white">Arnav Maitrey</strong>
        </p>
      </div>

    </footer>
  );
}
