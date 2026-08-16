import React from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { ArrowRight, AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const WarningSection: React.FC = () => {
  const { addToCart } = useCart();

  const handleScrollToProduct = () => {
    const el = document.getElementById('the-heat');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="warning" className="relative w-full min-h-[90vh] bg-[#050505] flex items-center justify-center overflow-hidden py-24 border-y border-white/5">
      
      {/* Background Volumetric Glow & Smoke */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-[#C41616]/20 via-[#5C0808]/10 to-transparent blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      {/* Giant Background Subdued Watermark */}
      <div className="absolute -left-10 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-5">
        <span className="font-display text-[26vw] font-black text-white leading-none uppercase">
          WARNING
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Typography Block */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col"
        >
          {/* Eyebrow Alert Tag */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#C41616]/10 border border-[#C41616]/40 text-[#C41616] text-xs font-mono tracking-widest uppercase mb-6 self-start">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>OFFICIAL NOTICE</span>
          </div>

          {/* Huge Warning Typography */}
          <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl font-black text-[#C41616] tracking-tight leading-[0.85] uppercase mb-4 crimson-text-glow">
            WARNING.
          </h2>

          <h3 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-[#F2EEE8] tracking-tight leading-[0.9] uppercase mb-8">
            THIS CHANGES FOOD.
          </h3>

          {/* Subtext */}
          <div className="border-l-2 border-[#C41616] pl-6 mb-10 py-1">
            <p className="font-display text-2xl sm:text-3xl text-[#F2EEE8] uppercase tracking-wide leading-tight mb-2">
              NOT ANOTHER CONDIMENT.<br />
              NOT ANOTHER BORING MEAL.
            </p>
            <p className="text-base text-[#8E8A85] font-normal max-w-lg leading-relaxed">
              BLAZE was not formulated for mild palates. One spoonful permanently rewires how you experience heat, texture, and savoriness. Once it touches your plate, there is no going back to plain food.
            </p>
          </div>

          {/* Action CTA */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={handleScrollToProduct}
              className="px-8 py-4 bg-[#C41616] hover:bg-[#a11212] text-black font-display text-2xl font-black tracking-wider transition-all duration-300 transform hover:translate-x-1 flex items-center space-x-3 shadow-[0_0_25px_rgba(196,22,22,0.4)] group"
              data-cursor="cta"
            >
              <span>MEET BLAZE</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => addToCart(PRODUCTS[0], 1)}
              className="px-6 py-4 bg-transparent hover:bg-white/5 border border-white/20 hover:border-[#C41616] text-[#F2EEE8] font-display text-xl tracking-wider transition-colors"
              data-cursor="cta"
            >
              QUICK ORDER (₹699)
            </button>
          </div>
        </motion.div>

        {/* Right Product Shadow Reveal: Bottle moving out of darkness */}
        <motion.div
          initial={{ opacity: 0.2, x: 60, filter: "brightness(0.4)" }}
          whileInView={{ opacity: 1, x: 0, filter: "brightness(1)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex items-center justify-center relative py-8"
        >
          {/* Subtle Dark Vignette Mask on Left of Bottle */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent z-10 pointer-events-none lg:w-24" />
          
          <div className="relative">
            <BottleRender size="lg" interactiveTilt={true} />
            
            {/* Ambient Heat Ground Blur */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-48 h-8 bg-[#C41616]/30 blur-xl rounded-full" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};
