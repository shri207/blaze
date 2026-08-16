import React from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { BlazeEmblem } from './BlazeEmblem';
import { ArrowDown, Flame, ShieldAlert } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const Hero: React.FC = () => {
  const { addToCart } = useCart();

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full min-h-screen lg:h-screen flex items-center justify-center bg-[#050505] overflow-hidden pt-20 pb-16 lg:py-0">
      
      {/* 1. Atmospheric Ambient Heat Glow and Volumetric Red Vignette */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/4 right-1/4 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-gradient-to-br from-[#C41616]/25 via-[#5C0808]/15 to-transparent rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
      </motion.div>

      {/* Film Grain Texture Layer */}
      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />

      {/* Large Cinematic Subtle Background Typography Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
        <span className="font-display text-[22vw] leading-none font-black text-white/[0.018] tracking-widest uppercase">
          BLAZE
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center min-h-[calc(100vh-6rem)]">
        
        {/* Left Column: Rebellious Brand Headline, Positioning & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1 pt-6 lg:pt-0">
          
          {/* Subtle Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center space-x-2 text-[#C41616] mb-4 sm:mb-6"
          >
            <Flame className="w-4 h-4 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono tracking-[0.3em] uppercase text-[#F2EEE8]/70">
              ORIGINAL CRUNCH FORMULA • 2026 EDITION
            </span>
          </motion.div>

          {/* Core Campaign Headline */}
          <div className="overflow-hidden mb-3 sm:mb-4">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl font-black text-[#F2EEE8] tracking-tight leading-[0.88] uppercase"
            >
              PUT SOME <br />
              <span className="text-[#C41616] crimson-text-glow">FIRE ON IT.</span>
            </motion.h1>
          </div>

          {/* Product Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mb-8"
          >
            <div className="flex items-center space-x-3 mb-2">
              <span className="font-display text-2xl sm:text-3xl text-[#F2EEE8] tracking-widest font-extrabold uppercase">
                BLAZE CHILI OIL
              </span>
              <span className="h-[2px] w-8 bg-[#C41616]" />
            </div>
            <p className="text-base sm:text-lg text-[#8E8A85] font-normal max-w-lg leading-relaxed">
              Bold heat. Deep flavor. Zero apologies. <br className="hidden sm:inline" />
              Crisp Sichuan chilies and aromatic garlic suspended in glowing ruby oil.
            </p>
          </motion.div>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 mb-8"
          >
            {/* Primary CTA: Crimson with Black Text */}
            <button
              onClick={() => addToCart(PRODUCTS[0], 1)}
              className="px-8 py-4 sm:py-4.5 bg-[#C41616] hover:bg-[#a31212] text-black font-display text-xl sm:text-2xl font-black tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_0_30px_rgba(196,22,22,0.5)] flex items-center justify-center space-x-3 group"
              data-cursor="cta"
            >
              <span>SHOP BLAZE</span>
              <span className="font-sans font-bold text-sm tracking-normal bg-black text-[#F2EEE8] px-2 py-0.5 rounded">
                ₹699
              </span>
            </button>

            {/* Secondary CTA: Transparent with thin crimson border */}
            <button
              onClick={() => handleScrollToSection('the-heat')}
              className="px-7 py-4 sm:py-4.5 bg-transparent hover:bg-white/5 border border-[#C41616]/60 hover:border-[#C41616] text-[#F2EEE8] font-display text-xl tracking-wider transition-all duration-300 flex items-center justify-center space-x-2 group"
              data-cursor="cta"
            >
              <span>FEEL THE HEAT</span>
              <ArrowDown className="w-4 h-4 text-[#C41616] group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>

          {/* Bottom Left Specification Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex items-center space-x-3 text-xs tracking-[0.25em] text-[#8E8A85] font-mono border-t border-white/10 pt-4"
          >
            <span className="text-[#C41616] font-bold">250 ML</span>
            <span>/</span>
            <span className="text-[#F2EEE8]">EXTRA HOT</span>
            <span>/</span>
            <span className="text-[#8E8A85]">MADE TO BLAZE</span>
          </motion.div>
        </div>

        {/* Right Column: High-Impact Centered Bottle Reveal with 3D Tilt */}
        <div className="lg:col-span-5 flex items-center justify-center order-1 lg:order-2 py-4 lg:py-0 relative">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Ambient Red Rim Light Aura */}
            <div className="absolute w-[300px] sm:w-[380px] h-[550px] bg-[#C41616]/30 rounded-full blur-[80px] pointer-events-none -z-10" />

            {/* Interactive 3D Tilted Bottle */}
            <BottleRender size="hero" interactiveTilt={true} />

            {/* Floating Editorial Badge Overlay */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute -right-2 sm:-right-6 top-1/4 hidden sm:flex flex-col bg-[#111111]/80 backdrop-blur-md border border-white/10 p-3.5 shadow-2xl rounded-sm max-w-[140px]"
            >
              <div className="flex items-center space-x-1 text-[#C41616] mb-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span className="text-[9px] font-mono font-bold uppercase">WARNING</span>
              </div>
              <span className="text-[10px] text-[#F2EEE8] font-semibold leading-tight">
                SLOW-BUILDING UNAPOLOGETIC HEAT
              </span>
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Floating Bottom Scroll Arrow Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
        onClick={() => handleScrollToSection('warning')}
      >
        <span className="text-[9px] tracking-[0.3em] font-mono text-[#8E8A85] uppercase mb-1">
          SCROLL
        </span>
        <ArrowDown className="w-3.5 h-3.5 text-[#C41616]" />
      </motion.div>
    </section>
  );
};
