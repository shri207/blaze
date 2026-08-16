import React, { useState, useEffect } from 'react';
import { BlazeEmblem } from './BlazeEmblem';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Menu, X, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'SHOP', href: '#shop' },
    { name: '3D BOTTLE', href: '#3d-studio' },
    { name: 'THE HEAT', href: '#the-heat' },
    { name: 'PAIRINGS', href: '#pairings' },
    { name: 'STORY', href: '#story' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/10 py-3.5 shadow-2xl'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-5 sm:py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Logo / Left */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-2.5 group"
            data-cursor="link"
          >
            <BlazeEmblem className="w-6 h-7 text-[#C41616] group-hover:scale-110 transition-transform duration-300" glow={true} />
            <div className="flex flex-col">
              <span className="font-display text-2xl sm:text-3xl font-black tracking-widest text-[#F2EEE8] group-hover:text-[#C41616] transition-colors leading-none">
                BLAZE
              </span>
              <span className="text-[7px] tracking-[0.3em] text-[#C41616] font-bold font-sans">
                CHILI OIL
              </span>
            </div>
          </a>

          {/* Desktop Nav Links / Center */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs lg:text-sm font-semibold tracking-[0.25em] text-[#F2EEE8]/80 hover:text-[#C41616] transition-colors relative py-1 group"
                data-cursor="link"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C41616] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action: Cart + Mobile Menu Toggle */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            {/* Cart Trigger */}
            <button
              onClick={openCart}
              className="relative flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-[#C41616]/15 hover:border-[#C41616]/60 transition-all duration-300 group"
              data-cursor="cta"
              aria-label="View Cart"
            >
              <ShoppingBag className="w-4 h-4 text-[#F2EEE8] group-hover:text-[#C41616] transition-colors" />
              <span className="text-xs font-bold tracking-widest text-[#F2EEE8] uppercase font-sans">
                CART <span className="text-[#C41616] font-extrabold ml-0.5">{totalItems}</span>
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#C41616] rounded-full animate-ping" />
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#F2EEE8] hover:text-[#C41616] transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-[#050505] z-40 md:hidden flex flex-col justify-between px-8 py-24"
          >
            {/* Background Red Ambient Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#5C0808]/20 via-transparent to-black pointer-events-none" />

            <div className="flex flex-col space-y-8 relative z-10">
              <div className="flex items-center space-x-2 text-[#C41616] mb-4">
                <Flame className="w-5 h-5 animate-pulse" />
                <span className="text-xs tracking-[0.3em] font-mono uppercase text-[#8E8A85]">
                  NAVIGATION
                </span>
              </div>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="font-display text-4xl sm:text-5xl font-black tracking-wider text-[#F2EEE8] hover:text-[#C41616] active:text-[#C41616] transition-colors flex items-center justify-between border-b border-white/10 pb-4"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-[#C41616]">0{idx + 1}</span>
                </motion.a>
              ))}
            </div>

            <div className="relative z-10 flex flex-col space-y-4 pt-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openCart();
                }}
                className="w-full py-4 bg-[#C41616] text-black font-display text-xl tracking-wider font-black flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span>OPEN CART ({totalItems})</span>
              </button>
              <div className="text-center text-xs tracking-[0.25em] text-[#8E8A85] font-sans">
                PUT SOME FIRE ON IT.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
