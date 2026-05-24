import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rohan Sharma',
    role: 'Peer, Galgotias University',
    avatar: '👨‍💻',
    quote: "Arnav's speed in integrating REST APIs with our Android Studio codebase during the hackathon was incredible. His dedication to writing clean Java objects and documentation saved us hours."
  },
  {
    id: 2,
    name: 'Dr. Anjali Mehta',
    role: 'IEEE Workshop Organizer',
    avatar: '👩‍🏫',
    quote: "Arnav conducted a peer workshop on Android UI design and Kotlin bindings. The students found his explanations highly intuitive, and the interactive app mockup was a huge success."
  },
  {
    id: 3,
    name: 'Sneha Iyer',
    role: 'Full Stack Team Lead',
    avatar: '👩‍💻',
    quote: 'Working with Arnav on backend endpoints was highly productive. His understanding of Spring Boot architecture, database security protocols, and system design is far beyond his college level.'
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 px-6 relative overflow-hidden bg-gradient-to-b from-transparent to-[#070709]">
      <div className="max-w-4xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            What People <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Say</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        {/* Testimonial Box */}
        <div className="relative flex flex-col items-center min-h-[280px]">
          
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="glass-panel p-8 md:p-12 rounded-3xl border border-white/5 bg-[#0e0e11]/80 max-w-2xl relative w-full flex flex-col justify-between"
            >
              {/* Quote Mark */}
              <Quote className="absolute top-6 right-6 text-white/5 w-16 h-16 pointer-events-none" />

              <div>
                <p className="font-inter text-sm md:text-base italic text-[#B3B3B3] leading-relaxed mb-8">
                  &ldquo;{testimonials[index].quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-2xl select-none">
                  {testimonials[index].avatar}
                </div>
                <div>
                  <h4 className="font-poppins text-xs font-bold text-white uppercase tracking-wider">
                    {testimonials[index].name}
                  </h4>
                  <p className="font-inter text-[10px] text-accent-blue font-semibold">
                    {testimonials[index].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controllers */}
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="p-3 rounded-full border border-white/10 bg-white/5 text-white hover:border-accent-purple hover:bg-accent-purple/10 hover:shadow-[0_0_15px_rgba(127,90,240,0.15)] transition-all active:scale-90"
            >
              <ChevronLeft size={16} />
            </button>
            
            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setDirection(idx > index ? 1 : -1);
                    setIndex(idx);
                  }}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === idx ? 'w-6 bg-accent-blue' : 'w-1.5 bg-white/10'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="p-3 rounded-full border border-white/10 bg-white/5 text-white hover:border-accent-blue hover:bg-accent-blue/10 hover:shadow-[0_0_15px_rgba(0,209,255,0.15)] transition-all active:scale-90"
            >
              <ChevronRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
