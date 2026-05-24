import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Laptop, Database, Wrench, Brain, Server } from 'lucide-react';

const categories = [
  { id: 'mobile', name: 'Mobile', icon: Smartphone },
  { id: 'backend', name: 'Backend', icon: Server },
  { id: 'frontend', name: 'Frontend', icon: Laptop },
  { id: 'databases', name: 'Databases & AI', icon: Database },
  { id: 'tools', name: 'Tools & DevOps', icon: Wrench },
];

const skills = {
  mobile: [
    { name: 'Android Studio', level: 'Expert', color: 'rgba(34, 197, 94, 0.4)', text: 'Android development IDE', icon: '🤖' },
    { name: 'Kotlin', level: 'Advanced', color: 'rgba(168, 85, 247, 0.4)', text: 'Native Android language', icon: '⚡' },
    { name: 'Java', level: 'Expert', color: 'rgba(239, 68, 68, 0.4)', text: 'Object-Oriented Mobile API', icon: '☕' },
    { name: 'Firebase', level: 'Advanced', color: 'rgba(245, 158, 11, 0.4)', text: 'Backend services & push notifications', icon: '🔥' },
  ],
  backend: [
    { name: 'Java OOP', level: 'Expert', color: 'rgba(239, 68, 68, 0.4)', text: 'Robust backend development', icon: '☕' },
    { name: 'Spring Boot', level: 'Expert', color: 'rgba(74, 222, 128, 0.4)', text: 'Microservices & web applications', icon: '🍃' },
    { name: 'REST APIs', level: 'Expert', color: 'rgba(99, 102, 241, 0.4)', text: 'Scalable routing & endpoints', icon: '🔌' },
    { name: 'Node.js', level: 'Intermediate', color: 'rgba(34, 197, 94, 0.4)', text: 'Asynchronous JS runtime', icon: '🟢' },
  ],
  frontend: [
    { name: 'React.js', level: 'Advanced', color: 'rgba(6, 182, 212, 0.4)', text: 'Interactive single page apps', icon: '⚛️' },
    { name: 'Tailwind CSS', level: 'Expert', color: 'rgba(14, 165, 233, 0.4)', text: 'Modern CSS framework styling', icon: '🎨' },
    { name: 'JavaScript', level: 'Advanced', color: 'rgba(234, 179, 8, 0.4)', text: 'Client-side scripting engine', icon: '🟨' },
    { name: 'HTML5 & CSS3', level: 'Expert', color: 'rgba(249, 115, 22, 0.4)', text: 'Semantic markup & responsive layouts', icon: '📄' },
  ],
  databases: [
    { name: 'MySQL', level: 'Advanced', color: 'rgba(59, 130, 246, 0.4)', text: 'Relational DB systems', icon: '🐬' },
    { name: 'PostgreSQL', level: 'Advanced', color: 'rgba(29, 78, 216, 0.4)', text: 'SQL backend store', icon: '🐘' },
    { name: 'MongoDB', level: 'Intermediate', color: 'rgba(34, 197, 94, 0.4)', text: 'NoSQL document database', icon: '🍃' },
    { name: 'Python & ML', level: 'Intermediate', color: 'rgba(234, 179,  yellow, 0.4)', text: 'TensorFlow & ML Basics', icon: '🐍' },
  ],
  tools: [
    { name: 'Git & GitHub', level: 'Advanced', color: 'rgba(255, 255, 255, 0.4)', text: 'Version control workflows', icon: '🐙' },
    { name: 'VS Code', level: 'Expert', color: 'rgba(59, 130, 246, 0.4)', text: 'Modern programming environment', icon: '💻' },
    { name: 'Figma', level: 'Advanced', color: 'rgba(236, 72, 153, 0.4)', text: 'Vector graphics and prototyping', icon: '📐' },
    { name: 'Postman', level: 'Advanced', color: 'rgba(249, 115, 22, 0.4)', text: 'API testing & collaboration', icon: '🚀' },
  ]
};

export default function TechStack() {
  const [activeTab, setActiveTab] = useState('mobile');

  return (
    <section id="skills" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            Tech <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Stack</span>
          </h2>
          <p className="font-poppins text-xs text-[#B3B3B3] tracking-widest uppercase mb-4">
            My development arsenal
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Tab Selection Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`relative px-5 py-3 rounded-xl font-poppins text-xs font-semibold tracking-wide flex items-center gap-2 transition-all duration-300 border ${
                  isActive 
                    ? 'border-accent-purple bg-accent-purple/10 text-white shadow-[0_0_15px_rgba(127,90,240,0.2)]'
                    : 'border-white/5 bg-white/5 text-[#B3B3B3] hover:text-white hover:border-white/10'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-accent-blue' : ''} />
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Grid of Tech Stack Cards */}
        <div className="min-h-[260px]">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {skills[activeTab].map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ 
                    y: -5,
                    borderColor: skill.color,
                    boxShadow: `0 0 25px ${skill.color}`
                  }}
                  className="glass-panel border-white/5 p-6 rounded-2xl cursor-default transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle inner background glow on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${skill.color} 0%, transparent 70%)` }}
                  />

                  <div>
                    {/* Header: Brand Icon / Level */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg select-none">
                        {skill.icon}
                      </div>
                      <span className="font-poppins text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/5 text-[#B3B3B3]">
                        {skill.level}
                      </span>
                    </div>

                    {/* Body: Title / Details */}
                    <h4 className="font-grotesk text-base font-bold text-white mb-1.5">
                      {skill.name}
                    </h4>
                    <p className="font-inter text-xs text-[#B3B3B3] leading-relaxed">
                      {skill.text}
                    </p>
                  </div>

                  {/* Indicator Line */}
                  <div 
                    className="w-full h-0.5 rounded-full bg-white/10 mt-6 group-hover:opacity-100 transition-opacity"
                    style={{ background: skill.color }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
