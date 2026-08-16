import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { FOOD_PAIRINGS } from '../data/products';
import { Flame, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const EditorialOrbit: React.FC = () => {
  const [activeDish, setActiveDish] = useState<string | null>(null);
  const { addToCart } = useCart();

  const noodles = FOOD_PAIRINGS.find(f => f.id === 'spicy-noodles')!;
  const eggs = FOOD_PAIRINGS.find(f => f.id === 'crispy-eggs')!;
  const pizza = FOOD_PAIRINGS.find(f => f.id === 'charred-pizza')!;
  const friedRice = FOOD_PAIRINGS.find(f => f.id === 'fried-rice')!;

  const handleScrollToShop = () => {
    const el = document.getElementById('shop');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full bg-[#050505] py-24 sm:py-36 overflow-hidden border-b border-white/5">
      
      {/* Center Volumetric Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-radial from-[#C41616]/18 via-[#5C0808]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <div className="flex items-center justify-center space-x-2 text-[#C41616] mb-3">
            <Flame className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
              CULINARY DOMINANCE
            </span>
          </div>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl font-black text-[#F2EEE8] tracking-tight leading-[0.88] uppercase mb-4">
            YOUR FOOD. <br />
            <span className="text-[#C41616] crimson-text-glow">OUR RULES.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#8E8A85] font-light tracking-wide">
            “Put it on what you love.”
          </p>
        </div>

        {/* Editorial Layout: Central Bottle with 4 Orbiting Dishes */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[640px]">
          
          {/* Left Column Dishes: Top-Left (Noodles) & Bottom-Left (Pizza) */}
          <div className="lg:col-span-4 flex flex-col space-y-8 order-2 lg:order-1">
            
            {/* Top Left: Noodles */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onMouseEnter={() => setActiveDish(noodles.id)}
              onMouseLeave={() => setActiveDish(null)}
              className="bg-[#0d0d0d] border border-white/10 p-4 rounded-sm hover:border-[#C41616] transition-all duration-300 group relative overflow-hidden shadow-xl"
            >
              <div className="h-44 rounded-sm overflow-hidden mb-3 relative">
                <img
                  src={noodles.image}
                  alt={noodles.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-2 left-3 font-display text-2xl font-black text-[#F2EEE8] uppercase">
                  {noodles.name}
                </span>
              </div>
              <p className="text-xs text-[#8E8A85] leading-relaxed">
                {noodles.description}
              </p>
            </motion.div>

            {/* Bottom Left: Pizza */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onMouseEnter={() => setActiveDish(pizza.id)}
              onMouseLeave={() => setActiveDish(null)}
              className="bg-[#0d0d0d] border border-white/10 p-4 rounded-sm hover:border-[#C41616] transition-all duration-300 group relative overflow-hidden shadow-xl"
            >
              <div className="h-44 rounded-sm overflow-hidden mb-3 relative">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-2 left-3 font-display text-2xl font-black text-[#F2EEE8] uppercase">
                  {pizza.name}
                </span>
              </div>
              <p className="text-xs text-[#8E8A85] leading-relaxed">
                {pizza.description}
              </p>
            </motion.div>

          </div>

          {/* Center Column: The BLAZE Bottle */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2 py-8 lg:py-0 relative">
            <div className="relative">
              {/* Pulsing Ember Aura */}
              <div className="absolute -inset-10 bg-[#C41616]/25 blur-3xl rounded-full animate-pulse-glow pointer-events-none" />
              <BottleRender size="hero" interactiveTilt={true} />
            </div>

            {/* Central Badge */}
            <div className="mt-6 flex flex-col items-center">
              <span className="text-[10px] font-mono tracking-[0.35em] text-[#C41616] font-bold uppercase">
                THE UNIFYING FLAME
              </span>
              <button
                onClick={() => addToCart(PRODUCTS[0], 1)}
                className="mt-3 px-6 py-2.5 bg-white/10 hover:bg-[#C41616] hover:text-black text-[#F2EEE8] font-display text-sm tracking-wider font-bold transition-colors uppercase border border-white/20"
                data-cursor="cta"
              >
                + ADD BOTTLE TO CART
              </button>
            </div>
          </div>

          {/* Right Column Dishes: Top-Right (Eggs) & Bottom-Right (Fried Rice) */}
          <div className="lg:col-span-4 flex flex-col space-y-8 order-3">
            
            {/* Top Right: Crispy Eggs */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              onMouseEnter={() => setActiveDish(eggs.id)}
              onMouseLeave={() => setActiveDish(null)}
              className="bg-[#0d0d0d] border border-white/10 p-4 rounded-sm hover:border-[#C41616] transition-all duration-300 group relative overflow-hidden shadow-xl"
            >
              <div className="h-44 rounded-sm overflow-hidden mb-3 relative">
                <img
                  src={eggs.image}
                  alt={eggs.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-2 left-3 font-display text-2xl font-black text-[#F2EEE8] uppercase">
                  {eggs.name}
                </span>
              </div>
              <p className="text-xs text-[#8E8A85] leading-relaxed">
                {eggs.description}
              </p>
            </motion.div>

            {/* Bottom Right: Fried Rice */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              onMouseEnter={() => setActiveDish(friedRice.id)}
              onMouseLeave={() => setActiveDish(null)}
              className="bg-[#0d0d0d] border border-white/10 p-4 rounded-sm hover:border-[#C41616] transition-all duration-300 group relative overflow-hidden shadow-xl"
            >
              <div className="h-44 rounded-sm overflow-hidden mb-3 relative">
                <img
                  src={friedRice.image}
                  alt={friedRice.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute bottom-2 left-3 font-display text-2xl font-black text-[#F2EEE8] uppercase">
                  {friedRice.name}
                </span>
              </div>
              <p className="text-xs text-[#8E8A85] leading-relaxed">
                {friedRice.description}
              </p>
            </motion.div>

          </div>

        </div>

        {/* Bottom Editorial Callout */}
        <div className="mt-16 text-center">
          <button
            onClick={handleScrollToShop}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-transparent border border-[#C41616] hover:bg-[#C41616] hover:text-black text-[#F2EEE8] font-display text-xl tracking-wider transition-all duration-300 font-bold uppercase group"
            data-cursor="cta"
          >
            <span>EXPLORE PAIRINGS & SHOP</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>
    </section>
  );
};
