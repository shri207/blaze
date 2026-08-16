import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';
import { Flame, Check, Plus, Minus, ShoppingBag, Zap, ShieldCheck } from 'lucide-react';

export const ProductShowcase: React.FC = () => {
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const { addToCart } = useCart();
  const product = PRODUCTS[0];

  const handleAdd = () => {
    addToCart(product, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const features = [
    {
      num: '01',
      title: 'DEEP HEAT',
      desc: 'A slow-building, multi-layered chili kick that lingers with warmth rather than a sharp chemical sting.'
    },
    {
      num: '02',
      title: 'RICH FLAVOR',
      desc: 'Savory, aromatic and intensely flavorful, infused with mountain garlic, star anise and toasted cassia bark.'
    },
    {
      num: '03',
      title: 'CRISPY CHILI',
      desc: 'Texture that stays shatteringly crisp on the plate, adding genuine physical crunch to every bite.'
    },
    {
      num: '04',
      title: 'GOES EVERYWHERE',
      desc: 'Noodles. Eggs. Pizza. Rice. Steamed dumplings. Vanilla ice cream. Everything.'
    }
  ];

  return (
    <section id="the-heat" className="relative w-full bg-[#080808] py-24 sm:py-32 overflow-hidden border-b border-white/5">
      
      {/* Background Ambience */}
      <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-radial from-[#C41616]/15 via-[#5C0808]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 sm:mb-20">
          <div className="flex items-center space-x-2 text-[#C41616] mb-3">
            <Flame className="w-4 h-4" />
            <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
              PRODUCT SPOTLIGHT
            </span>
          </div>
          <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl font-black text-[#F2EEE8] tracking-tight leading-none uppercase">
            THE <span className="text-[#C41616] crimson-text-glow">HEAT.</span>
          </h2>
        </div>

        {/* Showcase Grid: Interactive Bottle Left, Product Details Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: 3D Interactive Bottle Canvas with Rim Light & Hover response */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative bg-[#050505] border border-white/10 rounded-sm p-8 sm:p-12 shadow-2xl group">
            
            {/* Corner Markers for Dark Technical Luxury */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#C41616]" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#C41616]" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#C41616]" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#C41616]" />

            <div className="relative py-4">
              <BottleRender size="lg" interactiveTilt={true} />
            </div>

            {/* Micro Interaction Hint */}
            <div className="mt-4 text-center">
              <span className="text-[10px] tracking-[0.25em] font-mono text-[#8E8A85] uppercase">
                HOVER & TILT TO EXPLORE EMBER REFLECTION
              </span>
            </div>
          </div>

          {/* Right: Product Specifications, Features, Quantity & Buy Action */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Header / Volume & Title */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/10 pb-6 mb-8">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#C41616] uppercase font-bold block mb-1">
                  SIGNATURE SMALL-BATCH
                </span>
                <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-[#F2EEE8] uppercase tracking-wide">
                  BLAZE CHILI OIL
                </h3>
              </div>
              <div className="text-right">
                <span className="font-display text-3xl sm:text-4xl font-black text-[#C41616]">
                  250 ML
                </span>
                <span className="block text-[10px] font-mono text-[#8E8A85] tracking-widest uppercase">
                  NET CONTENT
                </span>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg text-[#F2EEE8]/90 font-normal leading-relaxed mb-8">
              Deep crimson chili oil packed with bold heat, rich texture and unapologetic flavor. Hand-crafted in small copper kettles with premium stone-ground Sichuan peppers and slow-toasted mountain garlic.
            </p>

            {/* 4 Feature Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {features.map((feat) => (
                <div key={feat.num} className="flex flex-col bg-[#0e0e0e] border border-white/5 p-4 rounded-sm hover:border-[#C41616]/40 transition-colors">
                  <div className="flex items-center space-x-2 mb-1.5">
                    <span className="font-display text-lg font-black text-[#C41616]">
                      {feat.num}
                    </span>
                    <span className="h-[1px] w-3 bg-[#C41616]/50" />
                    <span className="font-display text-lg font-black text-[#F2EEE8] tracking-wider uppercase">
                      {feat.title}
                    </span>
                  </div>
                  <p className="text-xs text-[#8E8A85] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Price & Quantity Selector & Add to Cart */}
            <div className="bg-[#111111] border border-white/10 p-6 sm:p-8 rounded-sm shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
              
              {/* Price & Guarantee */}
              <div className="flex flex-col">
                <div className="flex items-baseline space-x-3">
                  <span className="font-display text-4xl sm:text-5xl font-black text-[#F2EEE8]">
                    ₹{product.price * quantity}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm font-sans text-[#8E8A85] line-through">
                      ₹{product.originalPrice * quantity}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-1.5 text-[11px] font-mono text-[#8E8A85] mt-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C41616]" />
                  <span>TAXES INCLUDED • FAST DISPATCH</span>
                </div>
              </div>

              {/* Controls: Stepper + Add Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {/* Quantity Stepper */}
                <div className="flex items-center justify-between border border-white/20 bg-black/60 px-3 py-2 sm:py-3 rounded-sm min-w-[120px]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-[#8E8A85] hover:text-[#F2EEE8] transition-colors focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display text-xl font-bold text-[#F2EEE8] px-3 select-none">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-[#8E8A85] hover:text-[#F2EEE8] transition-colors focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Big Crimson Add To Cart Button */}
                <button
                  onClick={handleAdd}
                  className="px-8 py-4 bg-[#C41616] hover:bg-[#a61313] text-black font-display text-2xl font-black tracking-wider transition-all duration-300 transform active:scale-98 flex items-center justify-center space-x-3 shadow-[0_0_30px_rgba(196,22,22,0.5)]"
                  data-cursor="cta"
                >
                  <ShoppingBag className="w-5 h-5 text-black" />
                  <span>{addedAnimation ? 'ADDED TO CART!' : 'ADD TO CART'}</span>
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
