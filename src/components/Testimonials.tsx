import React from 'react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../data/products';
import { Flame, CheckCircle2, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="relative w-full bg-[#050505] py-24 sm:py-36 overflow-hidden border-b border-white/5">
      
      {/* Subtle Ambient Red Glow */}
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#C41616]/10 via-transparent to-transparent blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col mb-16 sm:mb-20">
          <div className="flex items-center space-x-2 text-[#C41616] mb-3">
            <Flame className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
              VERIFIED REBELLION
            </span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-[#F2EEE8] tracking-tight leading-none uppercase">
            HEAR THE <span className="text-[#C41616] crimson-text-glow">CULT.</span>
          </h2>
        </div>

        {/* Hero Featured Quote Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-[#0c0c0c] border border-white/10 p-8 sm:p-14 rounded-sm shadow-2xl relative mb-12 overflow-hidden"
        >
          {/* Background Decorative Quote Mark */}
          <div className="absolute -right-6 -bottom-8 text-white/[0.03] select-none pointer-events-none">
            <Quote className="w-64 h-64" />
          </div>

          <div className="relative z-10 max-w-4xl">
            <span className="text-xs font-mono tracking-[0.3em] text-[#C41616] uppercase font-bold block mb-4">
              COMMUNITY DISPATCH
            </span>
            <blockquote className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-[#F2EEE8] uppercase leading-[0.95] tracking-wide mb-8">
              “MY NOODLES HAVE NEVER RECOVERED. I PUT THIS ON EVERYTHING I TOUCH.”
            </blockquote>
            <div className="flex items-center space-x-3 text-xs sm:text-sm font-mono text-[#8E8A85]">
              <span className="text-[#F2EEE8] font-bold tracking-widest uppercase">
                VIKRAM S. — MUMBAI, IN
              </span>
              <span>•</span>
              <div className="flex items-center space-x-1 text-[#C41616]">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="tracking-widest uppercase">VERIFIED BLAZE FAN</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* 3 Secondary Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.slice(1).map((test, idx) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-[#0d0d0d] border border-white/10 p-6 sm:p-8 rounded-sm hover:border-[#C41616]/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-1 text-[#C41616] mb-4">
                  <Quote className="w-4 h-4" />
                </div>
                <p className="font-display text-xl sm:text-2xl font-bold text-[#F2EEE8] uppercase leading-tight mb-6">
                  {test.quote}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 flex flex-col space-y-1">
                <span className="text-xs font-mono font-bold text-[#F2EEE8] tracking-wider uppercase">
                  {test.author} • {test.location}
                </span>
                <span className="text-[10px] font-mono text-[#8E8A85] tracking-widest uppercase">
                  FAVORITE DISH: {test.favoriteDish}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
