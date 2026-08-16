import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS } from '../data/products';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import { BottleRender } from './BottleRender';
import { ShoppingBag, Plus, Minus, Check, Flame, ShieldCheck, Sparkles } from 'lucide-react';

export const ShopSection: React.FC = () => {
  const { addToCart, openCheckout } = useCart();
  const [quantities, setQuantities] = useState<Record<string, number>>({
    'blaze-single-250': 1,
    'blaze-duo-pack': 1,
    'blaze-triple-crate': 1
  });
  const [addedMap, setAddedMap] = useState<Record<string, boolean>>({});

  const handleQtyChange = (productId: string, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [productId]: Math.max(1, (prev[productId] || 1) + delta)
    }));
  };

  const handleAddToCart = (product: Product) => {
    const qty = quantities[product.id] || 1;
    addToCart(product, qty);
    setAddedMap(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedMap(prev => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  return (
    <section id="shop" className="relative w-full bg-[#080808] py-24 sm:py-36 overflow-hidden border-b border-white/5">
      
      {/* Background Volumetric Heat Glow */}
      <div className="absolute right-1/3 top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-radial from-[#C41616]/15 via-[#5C0808]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <div className="flex items-center justify-center space-x-2 text-[#C41616] mb-3">
            <Flame className="w-4 h-4 animate-pulse" />
            <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
              DIRECT FROM CULINARY LAB
            </span>
          </div>
          <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl font-black text-[#F2EEE8] tracking-tight leading-none uppercase mb-4">
            READY TO <span className="text-[#C41616] crimson-text-glow">BLAZE?</span>
          </h2>
          <p className="text-base sm:text-lg text-[#8E8A85] font-light">
            Secure your batch before the current production run sells out. Hand-packaged in matte black insulated crates.
          </p>
        </div>

        {/* 3 Product Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRODUCTS.map((prod, idx) => {
            const isFeatured = prod.id === 'blaze-duo-pack';
            const qty = quantities[prod.id] || 1;
            const isAdded = addedMap[prod.id] || false;

            return (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative bg-[#0d0d0d] border rounded-sm p-6 sm:p-8 flex flex-col justify-between transition-all duration-500 shadow-2xl ${
                  isFeatured
                    ? 'border-[#C41616] shadow-[0_0_40px_rgba(196,22,22,0.25)] lg:-translate-y-3'
                    : 'border-white/10 hover:border-white/25'
                }`}
              >
                {/* Top Tag Pill */}
                {prod.tag && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#C41616] text-black text-[10px] font-mono font-black tracking-widest uppercase px-3.5 py-1 rounded-full shadow-lg whitespace-nowrap">
                    {prod.tag}
                  </div>
                )}

                <div>
                  {/* Visual Render / Bottle Box */}
                  <div className="h-64 sm:h-72 w-full bg-black/60 rounded-sm mb-6 flex items-center justify-center relative overflow-hidden border border-white/5">
                    <div className="absolute inset-0 bg-radial from-[#C41616]/20 via-transparent to-transparent pointer-events-none" />
                    
                    {prod.id === 'blaze-single-250' && (
                      <BottleRender size="md" interactiveTilt={true} />
                    )}

                    {prod.id === 'blaze-duo-pack' && (
                      <div className="flex items-center space-x-[-24px]">
                        <div className="scale-90 opacity-90 rotate-[-4deg]">
                          <BottleRender size="md" interactiveTilt={false} />
                        </div>
                        <div className="scale-100 z-10 rotate-[4deg]">
                          <BottleRender size="md" interactiveTilt={true} />
                        </div>
                      </div>
                    )}

                    {prod.id === 'blaze-triple-crate' && (
                      <div className="flex items-center space-x-[-32px]">
                        <div className="scale-85 opacity-75 rotate-[-6deg]">
                          <BottleRender size="sm" interactiveTilt={false} />
                        </div>
                        <div className="scale-95 z-10">
                          <BottleRender size="md" interactiveTilt={true} />
                        </div>
                        <div className="scale-85 opacity-75 rotate-[6deg]">
                          <BottleRender size="sm" interactiveTilt={false} />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Header info */}
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-display text-3xl font-black text-[#F2EEE8] uppercase tracking-wide">
                        {prod.name}
                      </h3>
                      <span className="text-xs font-mono text-[#C41616] font-semibold block">
                        {prod.subtitle}
                      </span>
                    </div>
                    <span className="font-display text-xl text-[#8E8A85]">
                      {prod.volume}
                    </span>
                  </div>

                  <p className="text-xs text-[#8E8A85] leading-relaxed mb-6">
                    {prod.description}
                  </p>

                  {/* Feature Checklist */}
                  <div className="space-y-2 mb-8 border-t border-white/10 pt-4">
                    {prod.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-2 text-xs text-[#F2EEE8]/80">
                        <Sparkles className="w-3.5 h-3.5 text-[#C41616] shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price, Stepper & Action Controls */}
                <div className="border-t border-white/10 pt-6">
                  <div className="flex items-baseline justify-between mb-4">
                    <div className="flex items-baseline space-x-2">
                      <span className="font-display text-4xl font-black text-[#F2EEE8]">
                        ₹{prod.price * qty}
                      </span>
                      {prod.originalPrice && (
                        <span className="text-xs font-sans text-[#8E8A85] line-through">
                          ₹{prod.originalPrice * qty}
                        </span>
                      )}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center border border-white/20 bg-black px-2 py-1 rounded-sm">
                      <button
                        onClick={() => handleQtyChange(prod.id, -1)}
                        className="p-1 text-[#8E8A85] hover:text-white"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-display text-sm font-bold text-white px-2 select-none">
                        {qty}
                      </span>
                      <button
                        onClick={() => handleQtyChange(prod.id, 1)}
                        className="p-1 text-[#8E8A85] hover:text-white"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  {/* Add To Cart CTA */}
                  <button
                    onClick={() => handleAddToCart(prod)}
                    className={`w-full py-4 font-display text-xl font-black tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2 ${
                      isFeatured
                        ? 'bg-[#C41616] hover:bg-[#a31212] text-black shadow-[0_0_25px_rgba(196,22,22,0.5)]'
                        : 'bg-white/10 hover:bg-[#C41616] hover:text-black text-[#F2EEE8] border border-white/20'
                    }`}
                    data-cursor="cta"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>{isAdded ? 'ADDED TO CART!' : 'ADD TO CART'}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Free Shipping & Satisfaction Banner */}
        <div className="mt-16 bg-[#111111] border border-white/10 p-6 rounded-sm flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#C41616]/20 flex items-center justify-center text-[#C41616]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display text-lg font-black text-[#F2EEE8] uppercase block">
                FREE EXPRESS SHIPPING
              </span>
              <span className="text-xs text-[#8E8A85]">
                On all orders over ₹999 across India
              </span>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />

          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#C41616]/20 flex items-center justify-center text-[#C41616]">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display text-lg font-black text-[#F2EEE8] uppercase block">
                HEAT INTEGRITY GUARANTEE
              </span>
              <span className="text-xs text-[#8E8A85]">
                100% natural infusion, zero artificial capsicum extract
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
