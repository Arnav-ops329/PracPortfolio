import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';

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

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const socialLinks = [
  { name: 'GitHub', icon: GithubIcon, href: 'https://github.com/arnavmaitrey', color: 'hover:border-white/40 hover:shadow-[0_0_15px_rgba(255,255,255,0.15)] text-white' },
  { name: 'LinkedIn', icon: LinkedinIcon, href: 'https://linkedin.com/in/arnavmaitrey', color: 'hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] text-[#0A66C2]' },
  { name: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com', color: 'hover:border-pink-500/40 hover:shadow-[0_0_15px_rgba(236,72,153,0.15)] text-[#E1306C]' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);

    // Simulate sending time
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      // Clear form
      setFormData({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      
      {/* Background visual orb */}
      <div className="absolute top-[30%] right-[-10%] w-[350px] h-[350px] rounded-full bg-accent-purple/5 filter blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <h2 className="font-grotesk text-3xl md:text-4xl font-bold tracking-tight mb-2 text-white">
            Let's Build <span className="bg-gradient-to-r from-accent-purple to-accent-blue bg-clip-text text-transparent">Something Amazing</span>
          </h2>
          <p className="font-poppins text-xs text-[#B3B3B3] tracking-widest uppercase mb-4">
            Get in touch
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left panel: Info & Socials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            
            <div className="space-y-4">
              <h3 className="font-grotesk text-xl font-bold text-white leading-tight">
                Have an idea? Or looking for a skilled developer?
              </h3>
              <p className="font-inter text-xs text-[#B3B3B3] leading-relaxed">
                Whether you want to discuss full stack web applications, Android architectures, artificial intelligence integrations, or just want to connect, feel free to drop a message!
              </p>
            </div>

            {/* Direct Connect Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-white/5 bg-white/5 hover:border-accent-purple/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="font-poppins text-[10px] uppercase font-bold text-[#B3B3B3] tracking-wider">Email Me</h4>
                  <a href="mailto:arnav.maitrey@gmail.com" className="font-mono-code text-xs text-white hover:text-accent-blue transition-colors">
                    arnav.maitrey@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl glass-panel border-white/5 bg-white/5 hover:border-accent-blue/30 transition-colors">
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center text-accent-blue">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="font-poppins text-[10px] uppercase font-bold text-[#B3B3B3] tracking-wider">Call / Chat</h4>
                  <p className="font-mono-code text-xs text-white">
                    Galgotias University Campus, IN
                  </p>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="space-y-3">
              <h4 className="font-poppins text-[10px] uppercase font-bold text-white tracking-widest">
                Social Profiles
              </h4>
              <div className="flex gap-3">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`w-11 h-11 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center transition-all ${item.color}`}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right panel: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-3xl border border-white/5 bg-[#0b0b0d]/90 relative h-full flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Name input */}
                    <div className="space-y-2 relative">
                      <label className="font-poppins text-[10px] uppercase font-bold text-[#B3B3B3] tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-inter text-xs placeholder-[#666] outline-none focus:border-accent-purple focus:shadow-[0_0_15px_rgba(127,90,240,0.15)] transition-all"
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-2 relative">
                      <label className="font-poppins text-[10px] uppercase font-bold text-[#B3B3B3] tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-inter text-xs placeholder-[#666] outline-none focus:border-accent-blue focus:shadow-[0_0_15px_rgba(0,209,255,0.15)] transition-all"
                      />
                    </div>

                    {/* Message input */}
                    <div className="space-y-2 relative">
                      <label className="font-poppins text-[10px] uppercase font-bold text-[#B3B3B3] tracking-wider">
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        required
                        rows="4"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Let's build something amazing together..."
                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-inter text-xs placeholder-[#666] outline-none focus:border-accent-purple focus:shadow-[0_0_15px_rgba(127,90,240,0.15)] transition-all resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl font-poppins text-xs font-bold tracking-widest text-white bg-gradient-to-r from-accent-purple to-accent-blue hover:shadow-[0_0_20px_rgba(127,90,240,0.4)] active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {loading ? (
                        <span>TRANSMITTING MESSAGE...</span>
                      ) : (
                        <>
                          TRANSMIT REQUEST <Send size={12} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring' }}
                    className="flex flex-col items-center text-center py-10 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue shadow-[0_0_20px_rgba(0,209,255,0.2)]">
                      <CheckCircle2 size={36} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-grotesk text-xl font-bold text-white">
                        Transmission Successful!
                      </h3>
                      <p className="font-inter text-xs text-[#B3B3B3] max-w-sm">
                        Thank you for reaching out. Your message has been encrypted and sent. Arnav will get in touch with you shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full border border-white/15 hover:border-accent-purple text-xs font-poppins text-white bg-white/5 transition-all"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
