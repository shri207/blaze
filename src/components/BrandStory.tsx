import React from 'react';
import { motion } from 'motion/react';
import { BottleRender } from './BottleRender';
import { BlazeEmblem } from './BlazeEmblem';
import { Flame } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section id="story" className="relative w-full bg-[#050505] py-24 sm:py-36 overflow-hidden border-b border-white/5">
      
      {/* Background Volumetric Heat Smoke */}
      <div className="absolute left-1/4 bottom-1/4 w-[700px] h-[700px] bg-radial from-[#5C0808]/20 via-[#C41616]/10 to-transparent blur-[160px] pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Animated Horizontal Red Laser Glow Line */}
        <div className="relative w-full h-[2px] bg-white/10 overflow-hidden mb-16 sm:mb-24">
          <motion.div
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-transparent via-[#C41616] to-transparent shadow-[0_0_15px_#C41616]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Brand Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            <div className="flex items-center space-x-2 text-[#C41616] mb-4">
              <BlazeEmblem className="w-5 h-6 text-[#C41616]" glow={false} />
              <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
                THE BLAZE MANIFESTO
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-black text-[#F2EEE8] tracking-tight leading-[0.92] uppercase mb-3">
              WE DIDN'T MAKE <br />
              ANOTHER CHILI OIL.
            </h2>

            <h3 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black text-[#C41616] tracking-tight leading-[0.9] uppercase mb-8 crimson-text-glow">
              WE MADE BLAZE.
            </h3>

            <div className="space-y-6 text-base sm:text-lg text-[#8E8A85] font-light leading-relaxed max-w-xl">
              <p className="text-[#F2EEE8] font-normal border-l-2 border-[#C41616] pl-4">
                “Built for late-night noodles, crispy eggs, overloaded pizza and every plate that needs a little more attitude.”
              </p>
              <p>
                The condiment aisle had grown quiet, polite, and predictable. Plastic squeeze bottles of sweetened sauces masquerading as heat. We rejected every shortcut: no powdered heat substitutes, no artificial preservatives, and no compromises on texture.
              </p>
              <p>
                BLAZE was forged in the fire of late-night kitchen experiments. We wanted a chili oil that doesn't merely burn your tongue—it coats your palate in deep, toasted aromatics and delivers a crunch you can feel across the room.
              </p>
            </div>

            {/* Founder Signoff & Origin Tag */}
            <div className="mt-10 flex items-center space-x-6 border-t border-white/10 pt-6">
              <div>
                <span className="font-display text-2xl font-black text-[#F2EEE8] uppercase block">
                  BLAZE CULINARY LABS
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#C41616] uppercase">
                  BATCH #09 • EST. 2026
                </span>
              </div>
              <div className="h-8 w-[1px] bg-white/15" />
              <div className="text-xs font-mono text-[#8E8A85]">
                100% UNAPOLOGETIC
              </div>
            </div>

          </div>

          {/* Right Column: Emerging Bottle from Smoke */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            <div className="relative bg-[#080808] border border-white/10 p-8 sm:p-12 rounded-sm w-full flex flex-col items-center justify-center shadow-2xl overflow-hidden">
              
              {/* Internal Smoke Layers */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none z-10" />
              <div className="absolute -inset-10 bg-[#C41616]/20 blur-3xl rounded-full pointer-events-none" />

              <div className="relative z-10 py-6">
                <BottleRender size="lg" interactiveTilt={true} />
              </div>

              <div className="relative z-20 text-center mt-4">
                <span className="text-[11px] font-mono tracking-[0.3em] text-[#F2EEE8]/70 uppercase">
                  THE STANDARD OF HEAT
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
