import React from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { BlazeEmblem } from './BlazeEmblem';
import { ArrowRight, Flame } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const FinalCTA: React.FC = () => {
  const { addToCart } = useCart();

  const handleShop = () => {
    addToCart(PRODUCTS[0], 1);
  };

  return (
    <section className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center overflow-hidden py-24 sm:py-32">
      
      {/* Background Deep Cinematic Heat Aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] sm:w-[900px] h-[600px] sm:h-[900px] bg-radial from-[#C41616]/20 via-[#5C0808]/10 to-transparent blur-[160px]" />
      </div>
      
      <div className="absolute inset-0 bg-grain opacity-40 pointer-events-none" />

      {/* Centered Large Framing Typography Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-5">
        <span className="font-display text-[25vw] font-black text-white leading-none uppercase">
          BLAZE
        </span>
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 w-full relative z-10 text-center flex flex-col items-center">
        
        {/* Top Flame Emblem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <BlazeEmblem className="w-12 h-14 text-[#C41616]" glow={true} />
        </motion.div>

        {/* Huge Final Statement */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] font-black text-[#F2EEE8] tracking-tight leading-[0.84] uppercase mb-8"
        >
          PUT SOME <br />
          <span className="text-[#C41616] crimson-text-glow">FIRE ON IT.</span>
        </motion.h2>

        {/* Centered Illuminated BLAZE Bottle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="py-4 my-2 relative"
        >
          <BottleRender size="lg" interactiveTilt={true} />
        </motion.div>

        {/* Brand Sub-title */}
        <div className="my-6">
          <span className="font-display text-4xl sm:text-5xl font-black tracking-widest text-[#F2EEE8] uppercase block">
            BLAZE
          </span>
          <span className="text-xs font-mono tracking-[0.4em] text-[#C41616] font-bold uppercase">
            CHILI OIL
          </span>
        </div>

        {/* Final CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <button
            onClick={handleShop}
            className="px-10 py-5 bg-[#C41616] hover:bg-[#a61313] text-black font-display text-2xl sm:text-3xl font-black tracking-wider uppercase transition-all duration-300 transform hover:scale-105 active:scale-98 flex items-center space-x-3 shadow-[0_0_40px_rgba(196,22,22,0.6)]"
            data-cursor="cta"
          >
            <span>SHOP CHILI OIL</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </motion.div>

      </div>
    </section>
  );
};
