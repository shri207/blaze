import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Star, Zap } from 'lucide-react';

export const HeatMeter: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<'mild' | 'hot' | 'blaze'>('blaze');

  const heatData = {
    mild: {
      label: 'MILD',
      stars: 2,
      scoville: '15,000 — 25,000 SHU',
      experience: 'Pleasant gentle warmth with dominant garlic and sesame notes. For warm-ups.',
      color: '#B85C16'
    },
    hot: {
      label: 'HOT',
      stars: 4,
      scoville: '50,000 — 70,000 SHU',
      experience: 'Substantial kick that opens the sinuses. Good daily heat for spice enthusiasts.',
      color: '#d9381e'
    },
    blaze: {
      label: 'BLAZE',
      stars: 5,
      scoville: '100,000+ SHU BLEND',
      experience: 'Unapologetic, slow-building intensity that peaks into a euphoric toasted chili crunch. The definitive BLAZE formula.',
      color: '#C41616'
    }
  };

  const current = heatData[selectedLevel];

  return (
    <section className="relative w-full bg-[#080808] py-24 sm:py-32 overflow-hidden border-b border-white/5">
      
      {/* Background Volumetric Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-radial from-[#C41616]/15 via-transparent to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full relative z-10 text-center">
        
        {/* Section Header */}
        <div className="flex items-center justify-center space-x-2 text-[#C41616] mb-3">
          <Flame className="w-4 h-4 animate-pulse" />
          <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
            INTENSITY SPECTRUM
          </span>
        </div>

        <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-[#F2EEE8] tracking-tight leading-none uppercase mb-12 sm:mb-16">
          HOW <span className="text-[#C41616] crimson-text-glow">HOT?</span>
        </h2>

        {/* Sophisticated Interactive Horizontal Heat Scale */}
        <div className="bg-[#0e0e0e] border border-white/10 p-6 sm:p-12 rounded-sm shadow-2xl relative">
          
          {/* Top Label Toggle Tabs */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-8">
            {(['mild', 'hot', 'blaze'] as const).map((lvl) => {
              const isSelected = selectedLevel === lvl;
              const isBlaze = lvl === 'blaze';
              return (
                <button
                  key={lvl}
                  onClick={() => setSelectedLevel(lvl)}
                  className={`py-3 sm:py-4 px-2 rounded-sm font-display text-xl sm:text-3xl font-black tracking-wider uppercase transition-all duration-300 relative ${
                    isSelected
                      ? isBlaze
                        ? 'bg-[#C41616] text-black shadow-[0_0_30px_rgba(196,22,22,0.6)]'
                        : 'bg-white/15 text-[#F2EEE8] border border-white/30'
                      : 'bg-black/40 text-[#8E8A85] hover:text-[#F2EEE8] border border-white/5'
                  }`}
                  data-cursor="cta"
                >
                  {lvl === 'blaze' ? '🔥 BLAZE' : lvl.toUpperCase()}
                  {isBlaze && isSelected && (
                    <span className="absolute -top-2.5 right-2 bg-black text-[#C41616] text-[9px] font-mono font-bold px-1.5 py-0.5 border border-[#C41616]">
                      OUR BENCHMARK
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Animated Glowing Progress Bar Track */}
          <div className="relative w-full h-4 sm:h-5 bg-black rounded-full overflow-hidden border border-white/15 mb-10 p-0.5">
            {/* Background Track Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#B85C16]/40 via-[#d9381e]/60 to-[#C41616]" />
            
            {/* Active Level Fill Indicator */}
            <motion.div
              className="h-full rounded-full relative overflow-hidden"
              style={{
                backgroundColor: current.color,
                boxShadow: `0 0 20px ${current.color}`
              }}
              animate={{
                width: selectedLevel === 'mild' ? '33%' : selectedLevel === 'hot' ? '68%' : '100%'
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            >
              {/* Particle Sparks along progress */}
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/80 to-transparent"
              />
            </motion.div>
          </div>

          {/* Dynamic Active Heat Breakdown Card */}
          <motion.div
            key={selectedLevel}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-black/60 border border-white/10 p-6 rounded-sm text-left"
          >
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-xs font-mono tracking-widest text-[#8E8A85] uppercase">
                  HEAT LEVEL
                </span>
                <div className="flex items-center space-x-1 text-[#C41616]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < current.stars ? 'fill-[#C41616] text-[#C41616]' : 'text-white/20'}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm sm:text-base text-[#F2EEE8] max-w-xl leading-relaxed font-sans">
                {current.experience}
              </p>
            </div>

            <div className="text-right sm:border-l sm:border-white/10 sm:pl-6 shrink-0 w-full sm:w-auto">
              <span className="text-[10px] font-mono tracking-widest text-[#8E8A85] uppercase block">
                SCOVILLE BLEND ESTIMATE
              </span>
              <span className="font-display text-2xl sm:text-3xl font-black text-[#C41616]">
                {current.scoville}
              </span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
