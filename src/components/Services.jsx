import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Code2, Cpu, Database, Eye } from 'lucide-react';

const services = [
  {
    id: 1,
    title: 'Android App Development',
    description: 'Engineering native mobile software using Android Studio, Kotlin, and Java. Configuring database sync, push notifications, and local caches.',
    icon: Smartphone,
    color: 'text-green-400',
    glow: 'glass-panel-glow-blue'
  },
  {
    id: 2,
    title: 'Full Stack Web Apps',
    description: 'Building interactive and responsive web portals using React, Tailwind CSS, and full-fledged REST API backends in Spring Boot.',
    icon: Code2,
    color: 'text-accent-purple',
    glow: 'glass-panel-glow'
  },
  {
    id: 3,
    title: 'REST API Architectures',
    description: 'Structuring secure, scalable web APIs. Implementing JWT authorization, Spring Security filters, and high-speed database integrations.',
    icon: Database,
    color: 'text-accent-blue',
    glow: 'glass-panel-glow-blue'
  },
  {
    id: 4,
    title: 'UI/UX Implementations',
    description: 'Converting high-fidelity Figma designs into pixel-perfect, responsive frontend components. Integrating smooth interactive layouts.',
    icon: Eye,
    color: 'text-accent-cyan',
    glow: 'glass-panel-glow-blue'
  },
  {
    id: 5,
    title: 'AI-Integrated Solutions',
    description: 'Integrating artificial intelligence APIs (e.g. Gemini, OpenAI) into applications. Developing pipelines for crop analysis or intelligent data chat.',
    icon: Cpu,
    color: 'text-accent-violet',
    glow: 'glass-panel-glow'
  }
];

export default function Services() {
  return (
    <section className="py-20 px-6 relative overflow-hidden">
      
      {/* Visual background ambient orb */}
      <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 rounded-full bg-accent-blue/5 filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            What <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">I Do</span>
          </h2>
          <p className="font-poppins text-xs text-[#B3B3B3] tracking-widest uppercase mb-4">
            Services & Expertise
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            // Adjust card sizing to span last card on large screens for grid symmetry
            const isLast = index === services.length - 1;
            const cardClasses = `glass-panel ${service.glow} p-8 rounded-3xl flex flex-col justify-between h-72 cursor-default group relative overflow-hidden ${
              isLast ? 'md:col-span-2 lg:col-span-1' : ''
            }`;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-5%' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className={cardClasses}
              >
                {/* Floating inner ambient glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-white/0 group-hover:to-accent-purple/5 opacity-50 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Icon Block */}
                  <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center ${service.color} mb-6 border border-white/5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={22} />
                  </div>

                  {/* Text Details */}
                  <h3 className="font-grotesk text-lg font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="font-inter text-xs text-[#B3B3B3] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Neon Accent line */}
                <div className="w-8 h-0.5 rounded bg-white/10 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-accent-purple group-hover:to-accent-blue transition-all duration-500 mt-6" />

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
