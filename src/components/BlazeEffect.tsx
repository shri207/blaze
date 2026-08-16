import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FOOD_PAIRINGS } from '../data/products';
import { FoodPairing } from '../types';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { ArrowRight, Flame, X, Sparkles } from 'lucide-react';

export const BlazeEffect: React.FC = () => {
  const [selectedPairing, setSelectedPairing] = useState<FoodPairing | null>(null);
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent, pairing: FoodPairing) => {
    e.stopPropagation();
    addToCart(PRODUCTS[0], 1);
  };

  return (
    <section id="pairings" className="relative w-full bg-[#050505] py-24 sm:py-32 overflow-hidden border-b border-white/5">
      
      {/* Background Red Atmospheric Haze */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-radial from-[#C41616]/10 via-transparent to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#C41616] mb-3">
              <Flame className="w-4 h-4 animate-pulse" />
              <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
                THE BLAZE EFFECT
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-[#F2EEE8] tracking-tight leading-[0.88] uppercase">
              HEAT IN. <br />
              <span className="text-[#C41616] crimson-text-glow">FLAVOR OUT.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#8E8A85] max-w-sm font-normal leading-relaxed">
            Every dish transforms the second BLAZE hits the heat. Crispy chili flakes release toasted oils that cling to every surface.
          </p>
        </div>

        {/* 4 Cinematic Food Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FOOD_PAIRINGS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => setSelectedPairing(item)}
              className="group relative bg-[#0d0d0d] border border-white/10 rounded-sm overflow-hidden cursor-pointer flex flex-col h-[480px] transition-all duration-500 hover:border-[#C41616]/60 shadow-xl"
              data-cursor="cta"
            >
              {/* Image Container with Zoom & Crimson Filter */}
              <div className="relative w-full h-[62%] overflow-hidden bg-black">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 filter brightness-90 contrast-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Red Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-transparent to-transparent opacity-90" />
                <div className="absolute inset-0 bg-[#C41616]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-screen" />
                
                {/* Top Corner Index Tag */}
                <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] font-mono tracking-widest text-[#F2EEE8] border border-white/10">
                  0{idx + 1}
                </div>
              </div>

              {/* Card Content & Hover Title Shift */}
              <div className="flex-1 p-6 flex flex-col justify-between relative z-10 bg-[#0d0d0d]">
                <div className="transition-transform duration-500 group-hover:-translate-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-black text-[#F2EEE8] group-hover:text-[#C41616] transition-colors tracking-wide uppercase leading-tight mb-2">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#8E8A85] line-clamp-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Action Line: "ADD BLAZE →" */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={(e) => handleQuickAdd(e, item)}
                    className="flex items-center space-x-2 text-xs font-display tracking-[0.2em] text-[#C41616] group-hover:text-[#F2EEE8] transition-colors uppercase font-bold"
                  >
                    <span>ADD BLAZE</span>
                    <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                  </button>
                  <span className="text-[10px] font-mono text-[#8E8A85]">
                    PAIRING
                  </span>
                </div>
              </div>

              {/* Fine Red Accent Underline */}
              <div className="absolute bottom-0 inset-x-0 h-[2px] bg-[#C41616] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.div>
          ))}
        </div>

      </div>

      {/* Culinary Pairing Detail Modal */}
      <AnimatePresence>
        {selectedPairing && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPairing(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-[#111111] border border-white/20 p-6 sm:p-8 rounded-sm shadow-2xl z-10 overflow-hidden"
            >
              {/* Top Close Button */}
              <button
                onClick={() => setSelectedPairing(null)}
                className="absolute top-4 right-4 p-2 text-[#8E8A85] hover:text-[#F2EEE8] bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row gap-6 items-center mb-6">
                <div className="w-full sm:w-1/2 h-52 sm:h-60 rounded-sm overflow-hidden bg-black border border-white/10 relative">
                  <img
                    src={selectedPairing.image}
                    alt={selectedPairing.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                </div>

                <div className="w-full sm:w-1/2 flex flex-col justify-center">
                  <span className="text-[10px] font-mono tracking-[0.3em] text-[#C41616] uppercase font-bold mb-1">
                    FLAVOR ELEVATION
                  </span>
                  <h3 className="font-display text-4xl font-black text-[#F2EEE8] uppercase mb-1">
                    {selectedPairing.name}
                  </h3>
                  <p className="text-xs text-[#8E8A85] italic mb-4">
                    {selectedPairing.tagline}
                  </p>
                  <p className="text-xs text-[#F2EEE8]/90 leading-relaxed mb-4">
                    {selectedPairing.description}
                  </p>
                </div>
              </div>

              {/* Chef's Fire Note */}
              <div className="bg-[#080808] border border-[#C41616]/30 p-4 rounded-sm mb-6 flex items-start space-x-3">
                <Sparkles className="w-5 h-5 text-[#C41616] shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold text-[#F2EEE8] uppercase font-display block">
                    CHEF DRIZZLE TIP:
                  </span>
                  <p className="text-xs text-[#8E8A85] leading-relaxed">
                    {selectedPairing.chefTip}
                  </p>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setSelectedPairing(null)}
                  className="px-6 py-3 text-xs tracking-widest uppercase font-bold text-[#8E8A85] hover:text-[#F2EEE8]"
                >
                  CLOSE
                </button>
                <button
                  onClick={() => {
                    addToCart(PRODUCTS[0], 1);
                    setSelectedPairing(null);
                  }}
                  className="px-6 py-3 bg-[#C41616] hover:bg-[#a11212] text-black font-display text-lg font-black tracking-wider uppercase flex items-center space-x-2"
                >
                  <span>ORDER BLAZE NOW</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
