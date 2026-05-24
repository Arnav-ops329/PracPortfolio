import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, Code, GraduationCap } from 'lucide-react';

const milestones = [
  {
    id: 1,
    year: '2023 - Present',
    title: 'B.Tech CSE with AI Specialization',
    organization: 'Galgotias University',
    description: 'Focusing on core data structures, algorithms, object-oriented Java systems, database design, and machine learning fundamentals.',
    icon: GraduationCap,
    glow: 'border-accent-purple/30 shadow-[0_0_15px_rgba(127,90,240,0.15)]'
  },
  {
    id: 2,
    year: '2024',
    title: 'IEEE Student Chapter Activist',
    organization: 'Galgotias IEEE branch',
    description: 'Participated in workshops and organized student coding bootcamps. Collaborated with peers to design event portals.',
    icon: BookOpen,
    glow: 'border-accent-blue/30 shadow-[0_0_15px_rgba(0,209,255,0.15)]'
  },
  {
    id: 3,
    year: '2024 - 2025',
    title: 'Hackathons & Project Sprints',
    organization: 'National & University Hackathons',
    description: 'Developed agriculture assistant app concept "Kissan Saarthi" and built automated dashboard task boards under fast prototyping constraints.',
    icon: Award,
    glow: 'border-accent-violet/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]'
  },
  {
    id: 4,
    year: '2025',
    title: 'Open Source Contributor & Java Specialist',
    organization: 'GitHub Developer Community',
    description: 'Publishing utility projects, contributing to Android app architectures, and building REST integrations with Spring Boot and PostgreSQL.',
    icon: Code,
    glow: 'border-accent-cyan/30 shadow-[0_0_15px_rgba(110,231,255,0.15)]'
  }
];

export default function Journey() {
  return (
    <section id="journey" className="py-20 px-6 relative overflow-hidden">
      
      {/* Background radial highlight */}
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-80 h-80 rounded-full bg-accent-purple/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-20 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            My <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Journey</span>
          </h2>
          <p className="font-poppins text-xs text-[#B3B3B3] tracking-widest uppercase mb-4">
            Milestones & Milestones
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          
          {/* Vertical Glowing Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan opacity-40" />

          {/* Timeline Nodes */}
          <div className="space-y-16">
            {milestones.map((item, index) => {
              const Icon = item.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={item.id} 
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Glowing Node Dot Anchor */}
                  <div className="absolute left-4 md:left-1/2 top-1.5 -translate-x-[7px] z-20 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, type: 'spring' }}
                      className="w-4 h-4 rounded-full bg-black border-[3px] border-accent-blue shadow-[0_0_10px_rgba(0,209,255,0.8)]"
                    />
                  </div>

                  {/* Left Space / Offset for Desktop */}
                  <div className="hidden md:block w-1/2 px-8" />

                  {/* Actual Timeline Info Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    whileHover={{ y: -4 }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8"
                  >
                    <div className={`glass-panel p-6 rounded-2xl border ${item.glow} cursor-default`}>
                      
                      {/* Timeline Card Header */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div>
                          <span className="font-poppins text-[10px] font-bold text-accent-blue uppercase tracking-widest bg-accent-blue/10 px-2.5 py-0.5 rounded-full">
                            {item.year}
                          </span>
                          <h3 className="font-grotesk text-base md:text-lg font-bold text-white mt-2">
                            {item.title}
                          </h3>
                          <p className="font-poppins text-xs font-semibold text-accent-purple mt-0.5">
                            {item.organization}
                          </p>
                        </div>
                        
                        <div className="p-2 bg-white/5 rounded-xl text-white flex-shrink-0">
                          <Icon size={18} />
                        </div>
                      </div>

                      {/* Timeline Card Text */}
                      <p className="font-inter text-xs text-[#B3B3B3] leading-relaxed">
                        {item.description}
                      </p>

                    </div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
