import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ExternalLink, Play } from 'lucide-react';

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

const terminalCommands = [
  { id: 'whoami', label: 'whoami.sh', command: 'sh whoami.sh' },
  { id: 'github', label: 'github_stats.json', command: 'curl -s api.github.com/users/arnavmaitrey' },
  { id: 'leetcode', label: 'leetcode.py', command: 'python leetcode.py --stats' },
];

export default function CodingProfiles() {
  const [selectedCmd, setSelectedCmd] = useState('whoami');
  const [typedText, setTypedText] = useState('');
  const [terminalOutput, setTerminalOutput] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const outputRef = useRef(null);

  const getCommandOutput = (id) => {
    switch (id) {
      case 'whoami':
        return (
          <div className="space-y-2 text-[#00D1FF] font-mono-code text-xs">
            <p className="text-white"># Fetching professional developer profile...</p>
            <p className="text-[#B3B3B3]">
              {`{`} <br />
              &nbsp;&nbsp;&quot;name&quot;: &quot;Arnav Maitrey&quot;,<br />
              &nbsp;&nbsp;&quot;role&quot;: &quot;Android & Full Stack Developer&quot;,<br />
              &nbsp;&nbsp;&quot;university&quot;: &quot;Galgotias University&quot;,<br />
              &nbsp;&nbsp;&quot;specialization&quot;: &quot;Artificial Intelligence&quot;,<br />
              &nbsp;&nbsp;&quot;hobbies&quot;: [&quot;Open Source&quot;, &quot;Hackathons&quot;, &quot;System Design&quot;]<br />
              {`}`}
            </p>
          </div>
        );
      case 'github':
        return (
          <div className="space-y-4 text-xs font-mono-code">
            <p className="text-white"># Executing GitHub statistics payload...</p>
            <div className="grid grid-cols-2 gap-4 text-[#B3B3B3] bg-black/40 p-4 rounded-xl border border-white/5">
              <div>
                <p className="text-white font-bold">repositories</p>
                <p className="text-2xl text-accent-purple font-extrabold mt-1">32</p>
              </div>
              <div>
                <p className="text-white font-bold">total stars</p>
                <p className="text-2xl text-accent-blue font-extrabold mt-1">128</p>
              </div>
              <div>
                <p className="text-white font-bold">commits (2025)</p>
                <p className="text-2xl text-accent-cyan font-extrabold mt-1">480+</p>
              </div>
              <div>
                <p className="text-white font-bold">followers</p>
                <p className="text-2xl text-accent-violet font-extrabold mt-1">45</p>
              </div>
            </div>
            
            {/* Mock Contribution Grid */}
            <div className="space-y-1">
              <p className="text-[10px] text-white">Annual Contribution Graph Matrix:</p>
              <div className="flex gap-[3px] overflow-x-auto pb-2">
                {Array.from({ length: 24 }).map((_, i) => (
                  <div key={i} className="flex flex-col gap-[3px] flex-shrink-0">
                    {Array.from({ length: 7 }).map((_, j) => {
                      const level = Math.floor(Math.random() * 4);
                      const bgClasses = [
                        'bg-white/5',
                        'bg-green-900/40',
                        'bg-green-700/60',
                        'bg-green-400',
                      ];
                      return (
                        <div
                          key={j}
                          className={`w-2.5 h-2.5 rounded-[1.5px] ${bgClasses[level]}`}
                          style={{
                            boxShadow: level === 3 ? '0 0 6px rgba(74,222,128,0.5)' : 'none'
                          }}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case 'leetcode':
        return (
          <div className="space-y-3 text-xs font-mono-code text-[#B3B3B3]">
            <p className="text-white"># Connecting to LeetCode API engine...</p>
            <div className="flex items-center gap-6 p-4 bg-black/40 rounded-xl border border-white/5">
              <div className="relative w-20 h-20 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.05)" strokeWidth="6" fill="transparent" />
                  <circle cx="40" cy="40" r="32" stroke="#7F5AF0" strokeWidth="6" fill="transparent" 
                    strokeDasharray="200" strokeDashoffset="50" />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-sm font-bold text-white">256</span>
                  <span className="text-[8px] text-[#B3B3B3] uppercase">Solved</span>
                </div>
              </div>
              <div className="flex-1 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-green-400 font-semibold">Easy</span>
                  <span className="text-white font-bold">110 / 150</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-green-400" style={{ width: '73%' }} />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-yellow-500 font-semibold">Medium</span>
                  <span className="text-white font-bold">125 / 200</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500" style={{ width: '62%' }} />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-red-500 font-semibold">Hard</span>
                  <span className="text-white font-bold">21 / 50</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500" style={{ width: '42%' }} />
                </div>
              </div>
            </div>
            <p className="text-[10px] text-green-400 flex items-center gap-1">
              <span>● Status: Active Solver</span>
              <span>• Ranking: Top 15%</span>
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const handleCommandTrigger = (cmdObj) => {
    if (isTyping) return;
    setIsTyping(true);
    setTerminalOutput(null);
    setTypedText('');

    const targetText = cmdObj.command;
    let index = 0;

    const interval = setInterval(() => {
      setTypedText((prev) => prev + targetText.charAt(index));
      index++;
      if (index >= targetText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setTerminalOutput(getCommandOutput(cmdObj.id));
          setIsTyping(false);
          // Scroll down to show results
          if (outputRef.current) {
            outputRef.current.scrollIntoView({ behavior: 'smooth' });
          }
        }, 300);
      }
    }, 45);
  };

  useEffect(() => {
    // Run initial command
    const defaultCmd = terminalCommands.find(c => c.id === selectedCmd);
    if (defaultCmd) handleCommandTrigger(defaultCmd);
  }, []);

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            Coding <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Profiles</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Grid split: Profile Cards & Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: Quick shortcuts & profile links */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-grotesk text-lg font-bold text-white mb-4">
              Select Console Command:
            </h3>
            
            <div className="flex flex-row lg:flex-col gap-2.5 overflow-x-auto pb-2 lg:pb-0">
              {terminalCommands.map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => {
                    setSelectedCmd(cmd.id);
                    handleCommandTrigger(cmd);
                  }}
                  disabled={isTyping}
                  className={`flex-shrink-0 flex items-center justify-between gap-4 px-4 py-3 rounded-xl border font-poppins text-xs font-semibold tracking-wide transition-all ${
                    selectedCmd === cmd.id
                      ? 'border-accent-purple bg-accent-purple/10 text-white'
                      : 'border-white/5 bg-white/5 text-[#B3B3B3] hover:text-white hover:border-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Terminal size={14} className="text-accent-blue" />
                    {cmd.label}
                  </span>
                  <Play size={10} className="hidden lg:block opacity-60" />
                </button>
              ))}
            </div>

            <hr className="border-white/5 my-6" />

            <div className="grid grid-cols-2 gap-3">
              <a
                href="https://github.com/arnavmaitrey"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 text-xs font-poppins font-medium text-[#B3B3B3] hover:text-white hover:border-accent-purple transition-all"
              >
                <GithubIcon size={15} /> GitHub Profile
              </a>
              <a
                href="https://linkedin.com/in/arnavmaitrey"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 p-3 rounded-xl bg-white/5 border border-white/5 text-xs font-poppins font-medium text-[#B3B3B3] hover:text-white hover:border-accent-blue transition-all"
              >
                <LinkedinIcon size={15} /> LinkedIn Connect
              </a>
            </div>
          </div>

          {/* Right panel: Console Simulator */}
          <div className="lg:col-span-8">
            <div className="w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c0e]/90 shadow-2xl flex flex-col h-[340px]">
              
              {/* Terminal Window Header (macOS style dots) */}
              <div className="px-4 py-3 border-b border-white/5 bg-black/40 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F56] border border-[#E0443E]" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] border border-[#DEA123]" />
                  <div className="w-3 h-3 rounded-full bg-[#27C93F] border border-[#1AAB29]" />
                </div>
                <span className="font-mono-code text-[10px] text-[#B3B3B3]">
                  arnav@galgotias-machine:~
                </span>
                <div className="w-10" />
              </div>

              {/* Terminal Body */}
              <div className="p-5 flex-1 overflow-y-auto font-mono-code text-xs space-y-4">
                
                {/* Typed Command Line */}
                <div className="flex items-center gap-2 text-white">
                  <span className="text-accent-blue font-bold">arnav$</span>
                  <span>{typedText}</span>
                  {isTyping && <span className="w-2 h-4 bg-accent-blue animate-pulse" />}
                </div>

                {/* Command Output payload */}
                <AnimatePresence mode="wait">
                  {terminalOutput && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-left"
                    >
                      {terminalOutput}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div ref={outputRef} />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
