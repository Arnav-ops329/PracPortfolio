import React from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Users, Star, GraduationCap } from 'lucide-react';

const stats = [
  { label: 'Projects Built', value: '12+', icon: Code2, color: 'text-accent-purple', glow: 'glass-panel-glow' },
  { label: 'Technologies Learned', value: '25+', icon: Award, color: 'text-accent-blue', glow: 'glass-panel-glow-blue' },
  { label: 'GitHub Contributions', value: '450+', icon: Star, color: 'text-accent-violet', glow: 'glass-panel-glow' },
  { label: 'Workshops/Events', value: '5+', icon: Users, color: 'text-accent-cyan', glow: 'glass-panel-glow-blue' }
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            About <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Content Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Biography & Background Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-20%' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-[#B3B3B3] text-sm md:text-base leading-relaxed"
          >
            <h3 className="font-grotesk text-xl md:text-2xl font-bold text-white mb-4">
              Student, Developer, and AI Enthusiast
            </h3>
            
            <p>
              I am pursuing a <strong className="text-white font-medium">B.Tech in Computer Science Engineering with an AI Specialization</strong> at <span className="text-accent-blue font-semibold">Galgotias University</span>. From an early stage, I became fascinated by how software can solve complex real-world challenges, leading me to dive deep into Android Development and Full Stack Java engineering.
            </p>

            <p>
              As an <strong className="text-white font-medium">Android Developer</strong>, I construct lightweight and interactive mobile apps using Java, Kotlin, and Firebase. As a <strong className="text-white font-medium">Full Stack Java Developer</strong>, I design secure, robust RESTful APIs and databases using Spring Boot, Hibernate, MySQL, and React.
            </p>

            <p>
              My specialization in <strong className="text-white font-medium">Artificial Intelligence</strong> drives my interest in integrating smart features, such as predictive modeling, recommendation engines, and natural language processing, into standard web and mobile applications.
            </p>

            {/* University Tag */}
            <div className="flex items-center gap-3 p-4 rounded-xl glass-panel border-white/5 bg-white/5">
              <GraduationCap className="text-accent-purple flex-shrink-0" size={24} />
              <div>
                <h4 className="font-poppins text-xs font-bold text-white">Galgotias University</h4>
                <p className="font-inter text-[11px]">B.Tech CSE with AI Specialization (Ongoing)</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Statistics Cards */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -6, scale: 1.02 }}
                    className={`glass-panel ${stat.glow} p-6 rounded-2xl flex flex-col justify-between h-40 cursor-default`}
                  >
                    <div className="flex justify-between items-start">
                      <div className={`p-2.5 rounded-xl bg-white/5 ${stat.color} flex items-center justify-center`}>
                        <Icon size={20} />
                      </div>
                      <span className="text-3xl font-extrabold font-grotesk tracking-tight text-white">
                        {stat.value}
                      </span>
                    </div>
                    
                    <div>
                      <h4 className="font-poppins text-xs font-semibold text-white tracking-wide">
                        {stat.label}
                      </h4>
                      <p className="font-inter text-[10px] text-[#B3B3B3] mt-0.5">
                        Verified Milestones
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
