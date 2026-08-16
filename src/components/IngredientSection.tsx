import React, { useState } from 'react';
import { motion } from 'motion/react';
import { INGREDIENTS } from '../data/products';
import { Flame, Info } from 'lucide-react';

export const IngredientSection: React.FC = () => {
  const [activeIngredient, setActiveIngredient] = useState(INGREDIENTS[0]);

  return (
    <section className="relative w-full bg-[#080808] py-24 sm:py-32 overflow-hidden border-b border-white/5">
      
      {/* Background Volumetric Ambience */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#C41616]/12 via-[#5C0808]/5 to-transparent blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#C41616] mb-3">
              <Flame className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
                RAW INGREDIENTS
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl font-black text-[#F2EEE8] tracking-tight leading-[0.88] uppercase">
              WHAT'S <span className="text-[#C41616] crimson-text-glow">INSIDE.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8E8A85] max-w-xs font-mono uppercase tracking-widest">
            ZERO FILLERS • NO PRESERVATIVES • 100% PURE EXTRACTION
          </p>
        </div>

        {/* Interactive Floating Pill Labels Bar */}
        <div className="flex flex-wrap items-center gap-3 mb-12">
          {INGREDIENTS.map((item) => {
            const isSelected = activeIngredient.id === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIngredient(item)}
                className={`px-5 py-3 rounded-full text-xs sm:text-sm font-display tracking-widest uppercase transition-all duration-300 border flex items-center space-x-2 ${
                  isSelected
                    ? 'bg-[#C41616] text-black border-[#C41616] font-black shadow-[0_0_20px_rgba(196,22,22,0.5)]'
                    : 'bg-black/60 text-[#F2EEE8]/80 border-white/15 hover:border-[#C41616]/60 hover:text-[#F2EEE8]'
                }`}
                data-cursor="cta"
              >
                <span>{item.name}</span>
                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-black" />}
              </button>
            );
          })}
        </div>

        {/* Ingredient Showcase Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0d0d0d] border border-white/10 p-6 sm:p-10 rounded-sm shadow-2xl">
          
          {/* Left: Active Ingredient Macro High-Res Photo */}
          <div className="lg:col-span-7 h-[360px] sm:h-[440px] rounded-sm overflow-hidden relative bg-black border border-white/10">
            <motion.img
              key={activeIngredient.id}
              src={activeIngredient.image}
              alt={activeIngredient.name}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover filter brightness-90 contrast-115"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
              <span className="text-[10px] font-mono tracking-widest text-[#C41616] uppercase bg-black/80 px-2.5 py-1 border border-white/10">
                {activeIngredient.role}
              </span>
            </div>
          </div>

          {/* Right: Ingredient Profile & Story */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs font-mono tracking-[0.3em] text-[#8E8A85] uppercase mb-2">
              TERROIR & ORIGIN
            </span>
            <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-[#F2EEE8] uppercase tracking-wide mb-3">
              {activeIngredient.name}
            </h3>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#C41616] mb-6">
              <Info className="w-3.5 h-3.5" />
              <span>SOURCE: {activeIngredient.origin}</span>
            </div>
            
            <p className="text-base text-[#8E8A85] leading-relaxed mb-8">
              {activeIngredient.description}
            </p>

            <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <span className="block text-[10px] font-mono text-[#8E8A85] uppercase tracking-widest">
                  EXTRACTION METHOD
                </span>
                <span className="font-display text-lg font-bold text-[#F2EEE8] uppercase">
                  SLOW COPPER INFUSION
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-mono text-[#8E8A85] uppercase tracking-widest">
                  TEXTURE IMPACT
                </span>
                <span className="font-display text-lg font-bold text-[#C41616] uppercase">
                  SHATTER CRUNCH
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
