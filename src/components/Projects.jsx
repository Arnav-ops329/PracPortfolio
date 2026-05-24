import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const GithubIcon = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const projectsList = [
  {
    id: 1,
    title: 'Kissan Saarthi',
    description: 'An AI-integrated agriculture assistance application for farmers. Offers crop disease detection, soil condition analysis, and smart recommendation feeds.',
    tech: ['Flutter', 'Firebase', 'Gemini AI API', 'Dart'],
    image: '/images/kissan_saarthi.png',
    github: 'https://github.com/arnavmaitrey',
    live: '#'
  },
  {
    id: 2,
    title: 'Full Stack Task Manager',
    description: 'A enterprise productivity platform with user authentication, custom work boards, automated deadlines, and analytical data dashboards.',
    tech: ['React.js', 'Spring Boot', 'REST APIs', 'MySQL'],
    image: '/images/task_manager.png',
    github: 'https://github.com/arnavmaitrey',
    live: '#'
  },
  {
    id: 3,
    title: 'Android Chat Application',
    description: 'A real-time messaging application featuring custom authentication, end-to-end sync, push notifications, and modern user avatars.',
    tech: ['Android Studio', 'Java', 'Firebase Realtime DB'],
    image: '/images/chat_app.png',
    github: 'https://github.com/arnavmaitrey',
    live: '#'
  },
  {
    id: 4,
    title: 'Developer Portfolio',
    description: 'A premium futuristic portfolio with a modern dark aesthetic, blurry smoke backdrops, glowing accents, and high-fidelity animations.',
    tech: ['React.js', 'Tailwind CSS v4', 'Framer Motion'],
    image: '/images/dev_portfolio.png',
    github: 'https://github.com/arnavmaitrey',
    live: '#'
  }
];

export default function Projects() {
  
  // Custom 3D Tilt calculations
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Max rotation is 10 degrees
    const rotateX = ((centerY - y) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
  };

  return (
    <section id="projects" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            Featured <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="font-poppins text-xs text-[#B3B3B3] tracking-widest uppercase mb-4">
            Recent Creations
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsList.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.7, delay: idx * 0.1 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out' }}
              className="glass-panel border-white/5 rounded-3xl overflow-hidden group cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Project Image Panel */}
                <div className="relative h-60 w-full overflow-hidden border-b border-white/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-70" />
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                  {/* Subtle Tech Label Indicator */}
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 text-[9px] font-semibold font-poppins tracking-wider uppercase bg-black/60 backdrop-blur-md rounded-full border border-white/10 text-accent-blue">
                    Project {idx + 1}
                  </span>
                </div>

                {/* Project Core Content */}
                <div className="p-8">
                  <h3 className="font-grotesk text-xl font-bold text-white mb-3 group-hover:text-accent-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-inter text-xs text-[#B3B3B3] leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-[10px] font-medium font-poppins bg-white/5 border border-white/5 text-[#FFFFFF] rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons Footer */}
              <div className="p-8 pt-0 flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 text-xs font-semibold text-white bg-white/5 hover:bg-accent-purple/10 hover:border-accent-purple transition-all duration-300"
                >
                  <GithubIcon size={14} /> Repository
                </a>
                
                <a
                  href={project.live}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-black bg-white hover:bg-accent-blue/10 hover:text-white hover:border-accent-blue border border-transparent transition-all duration-300"
                >
                  <ExternalLink size={14} /> Live Demo
                </a>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
