import React, { useState } from 'react';
import { BlazeEmblem } from './BlazeEmblem';
import { Flame, ArrowRight, CheckCircle2, Instagram, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full bg-[#030303] text-[#F2EEE8] border-t border-white/10 pt-20 pb-12 overflow-hidden">
      
      {/* Subtle Grain and Background Glow */}
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-radial from-[#C41616]/10 via-transparent to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Top Newsletter & Brand Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          
          {/* Left Column: Brand Statement */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <BlazeEmblem className="w-8 h-9 text-[#C41616]" glow={false} />
                <span className="font-display text-4xl font-black tracking-wider text-[#F2EEE8]">
                  BLAZE
                </span>
              </div>
              <p className="text-sm text-[#8E8A85] max-w-sm leading-relaxed mb-6 font-normal">
                Cinematic, small-batch chili oil engineered with stone-ground chilies and shatteringly crisp garlic. Unapologetic heat for every meal.
              </p>
            </div>

            <div className="text-xs font-mono text-[#C41616] tracking-widest uppercase">
              “PUT SOME FIRE ON IT.”
            </div>
          </div>

          {/* Center Column: Navigation Links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div>
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#8E8A85] uppercase block mb-4">
                EXPLORE
              </span>
              <ul className="space-y-2.5 text-xs font-display tracking-widest uppercase">
                <li>
                  <button onClick={() => scrollToSection('shop')} className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    SHOP
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('story')} className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    OUR STORY
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('pairings')} className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    PAIRINGS
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('the-heat')} className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    THE HEAT
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#8E8A85] uppercase block mb-4">
                CONNECT
              </span>
              <ul className="space-y-2.5 text-xs font-display tracking-widest uppercase">
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    INSTAGRAM
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    TWITTER / X
                  </a>
                </li>
                <li>
                  <a href="mailto:heat@blazeoil.com" className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    CONTACT LAB
                  </a>
                </li>
                <li>
                  <a href="#shop" className="text-[#F2EEE8] hover:text-[#C41616] transition-colors">
                    WHOLESALE
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Newsletter Subscription */}
          <div className="lg:col-span-4 flex flex-col justify-start">
            <span className="text-[11px] font-mono tracking-[0.25em] text-[#8E8A85] uppercase block mb-2">
              DISPATCHES
            </span>
            <h3 className="font-display text-3xl font-black text-[#F2EEE8] uppercase mb-2">
              GET THE HEAT.
            </h3>
            <p className="text-xs text-[#8E8A85] mb-4">
              Receive secret drop announcements, limited batch releases, and late-night culinary recipes.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                placeholder="YOUR EMAIL"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#111111] border border-white/15 px-4 py-3 text-xs font-mono uppercase text-[#F2EEE8] placeholder-[#8E8A85] focus:outline-none focus:border-[#C41616] flex-1 rounded-sm"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#C41616] hover:bg-[#a11212] text-black font-display text-lg font-black tracking-wider uppercase transition-colors rounded-sm"
                data-cursor="cta"
              >
                JOIN
              </button>
            </form>

            {subscribed && (
              <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-mono mt-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>WELCOME TO THE FIRE. CHECK YOUR INBOX.</span>
              </div>
            )}
          </div>

        </div>

        {/* Giant Watermark BLAZE Text */}
        <div className="py-12 border-b border-white/5 flex items-center justify-center select-none opacity-10">
          <span className="font-display text-[15vw] font-black text-[#F2EEE8] tracking-widest leading-none">
            BLAZE
          </span>
        </div>

        {/* Bottom Legal, Policy & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#8E8A85]">
          <div className="flex flex-wrap items-center gap-6">
            <a href="#terms" className="hover:text-[#F2EEE8] transition-colors">Terms of Service</a>
            <a href="#privacy" className="hover:text-[#F2EEE8] transition-colors">Privacy Policy</a>
            <a href="#shipping" className="hover:text-[#F2EEE8] transition-colors">Shipping & Returns</a>
            <a href="#batch" className="hover:text-[#F2EEE8] transition-colors">Batch Verifications</a>
          </div>

          <div>
            © 2026 BLAZE CHILI OIL. ALL RIGHTS RESERVED.
          </div>
        </div>

      </div>
    </footer>
  );
};
