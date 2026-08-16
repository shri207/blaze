import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

export const NotForBoring: React.FC = () => {
  return (
    <section className="relative w-full min-h-[90vh] lg:min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden py-24">
      
      {/* Background Macro Food Texture with Parallax and Vignette */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          initial={{ scale: 1.15, opacity: 0.3 }}
          whileInView={{ scale: 1, opacity: 0.45 }}
          viewport={{ once: false }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="w-full h-full"
        >
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2000&auto=format&fit=crop"
            alt="Macro dried chilies, crushed flakes and crimson chili oil"
            className="w-full h-full object-cover filter brightness-50 contrast-125 saturate-150"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        {/* Dark Editorial Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="absolute inset-0 bg-[#C41616]/10 mix-blend-color" />
      </div>

      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />

      {/* Foreground Content */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 w-full relative z-10 text-center flex flex-col items-center">
        
        {/* Emblem Top Mark */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-center mb-6"
        >
          <div className="w-12 h-12 rounded-full border border-[#C41616]/40 bg-black/60 flex items-center justify-center text-[#C41616] shadow-[0_0_20px_rgba(196,22,22,0.4)]">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
        </motion.div>

        {/* Huge Rebellious Statement */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <h2 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black text-[#F2EEE8] leading-[0.82] tracking-tight uppercase">
            NOT FOR <br />
            <span className="text-[#C41616] crimson-text-glow">THE BORING.</span>
          </h2>
        </motion.div>

        {/* Small Supporting Manifesto Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-xl mx-auto"
        >
          <p className="text-lg sm:text-2xl font-light text-[#F2EEE8]/90 tracking-wide font-sans leading-relaxed mb-8">
            “Made for people who think food should have an attitude.”
          </p>
          <div className="flex items-center justify-center space-x-3">
            <div className="h-[1px] w-12 bg-[#C41616]" />
            <span className="text-xs font-mono tracking-[0.35em] text-[#8E8A85] uppercase">
              NO BLAND PLATES ALLOWED
            </span>
            <div className="h-[1px] w-12 bg-[#C41616]" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
