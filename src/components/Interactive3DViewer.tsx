import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ThreeBottleCanvas } from './ThreeBottleCanvas';
import { BlazeEmblem } from './BlazeEmblem';
import { 
  RotateCw, 
  Flame, 
  Sparkles, 
  Sun, 
  Layers, 
  Eye, 
  Compass, 
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/products';

export const Interactive3DViewer: React.FC = () => {
  const { addToCart } = useCart();
  const [activePreset, setActivePreset] = useState<'cinematic' | 'inferno' | 'obsidian' | 'ember'>('cinematic');
  const [autoRotate, setAutoRotate] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const hotspots = [
    {
      id: 1,
      title: 'AIR-TIGHT RIBBED CAP',
      subtitle: 'VOLATILE OIL PRESERVATION',
      desc: 'Precision engineered matte black knurled cap with tamper-evident band prevents aromatic degradation.',
      y: '18%'
    },
    {
      id: 2,
      title: 'RUBY CRUSHED INFUSION',
      subtitle: '100,000+ SCOVILLE LIQUID CORE',
      desc: 'Deep crimson cold-infused oil that absorbs full terpene profiles without boiling or burning.',
      y: '38%'
    },
    {
      id: 3,
      title: 'TACTILE MATTE LABEL',
      subtitle: 'EMBOSSED BLAZE FLAME',
      desc: 'Velvet-finish waterproof label featuring the signature fiery pepper icon and batch registration.',
      y: '60%'
    },
    {
      id: 4,
      title: 'CRISPY SEDIMENT RESERVOIR',
      subtitle: 'SLOW-ROASTED MOUNTAIN GARLIC',
      desc: 'Dense reservoir of shatteringly crisp garlic chunks, sun-dried chili flakes, and toasted sesame seeds.',
      y: '82%'
    }
  ];

  const presets = [
    { id: 'cinematic', label: 'CINEMATIC STUDIO', icon: Sun, desc: 'Sharp white key + signature crimson rim lighting' },
    { id: 'inferno', label: 'INFERNO FORGE', icon: Flame, desc: 'High-intensity molten red backlighting' },
    { id: 'obsidian', label: 'OBSIDIAN STEALTH', icon: Layers, desc: 'Deep matte dark luxury finish' },
    { id: 'ember', label: 'VOLCANIC EMBER', icon: Sparkles, desc: 'Warm amber glow with particle embers' }
  ] as const;

  return (
    <section id="3d-studio" className="relative w-full bg-[#040404] py-24 sm:py-36 overflow-hidden border-b border-white/5">
      
      {/* Dynamic Background Aura based on Preset */}
      <div 
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] sm:w-[1100px] h-[600px] sm:h-[800px] rounded-full blur-[170px] pointer-events-none transition-all duration-700"
        style={{
          background: activePreset === 'inferno' 
            ? 'radial-gradient(circle, rgba(255, 30, 0, 0.25) 0%, rgba(120, 10, 0, 0.15) 50%, transparent 80%)'
            : activePreset === 'ember'
            ? 'radial-gradient(circle, rgba(255, 100, 0, 0.2) 0%, rgba(150, 40, 0, 0.1) 50%, transparent 80%)'
            : activePreset === 'obsidian'
            ? 'radial-gradient(circle, rgba(196, 22, 22, 0.1) 0%, rgba(30, 30, 30, 0.2) 50%, transparent 80%)'
            : 'radial-gradient(circle, rgba(196, 22, 22, 0.2) 0%, rgba(92, 8, 8, 0.12) 50%, transparent 80%)'
        }}
      />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-[#C41616] mb-3">
              <Compass className="w-4 h-4 animate-spin-slow" />
              <span className="text-xs font-mono tracking-[0.35em] uppercase text-[#8E8A85]">
                3D CULINARY LAB INSPECTION
              </span>
            </div>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-9xl font-black text-[#F2EEE8] tracking-tight leading-[0.88] uppercase">
              EXPLORE THE <span className="text-[#C41616] crimson-text-glow">3D BOTTLE.</span>
            </h2>
          </div>

          <div className="flex flex-col items-start sm:items-end">
            <span className="text-xs font-mono text-[#8E8A85] uppercase tracking-widest mb-1">
              RENDER SPECIFICATION
            </span>
            <span className="text-sm font-display text-[#F2EEE8] font-bold uppercase tracking-wider">
              REAL-TIME WEBGL • PHYSICAL TRANSMISSION & IOR 1.52
            </span>
          </div>
        </div>

        {/* Studio Stage Layout: Interactive 3D Bottle in Center + Hotspot Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0a0a0a] border border-white/10 rounded-sm p-6 sm:p-10 shadow-2xl relative">
          
          {/* Top Corner Technical Crosshairs */}
          <div className="absolute top-3 left-3 text-[10px] font-mono text-white/30 select-none">
            + [3D_COORD_ROT_ACTIVE]
          </div>
          <div className="absolute top-3 right-3 text-[10px] font-mono text-[#C41616] select-none flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[#C41616] animate-pulse" />
            LIVE VIEWPORT
          </div>

          {/* Left Column: Lighting & Studio Controls */}
          <div className="lg:col-span-3 flex flex-col space-y-6 order-2 lg:order-1">
            <div>
              <span className="text-[11px] font-mono tracking-[0.25em] text-[#8E8A85] uppercase block mb-3">
                LIGHTING ENVIRONMENT
              </span>
              <div className="space-y-2">
                {presets.map((preset) => {
                  const Icon = preset.icon;
                  const isSelected = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      onClick={() => setActivePreset(preset.id)}
                      className={`w-full p-3 text-left border rounded-sm transition-all duration-300 flex items-center space-x-3 ${
                        isSelected
                          ? 'bg-[#C41616] text-black border-[#C41616] font-bold shadow-[0_0_20px_rgba(196,22,22,0.4)]'
                          : 'bg-black/60 text-[#8E8A85] border-white/10 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isSelected ? 'text-black' : 'text-[#C41616]'}`} />
                      <div className="min-w-0 flex-1">
                        <span className="font-display text-sm tracking-wider uppercase block truncate">
                          {preset.label}
                        </span>
                        <span className={`text-[9px] block truncate ${isSelected ? 'text-black/80' : 'text-[#8E8A85]'}`}>
                          {preset.desc}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Turntable Auto-Rotate Toggle */}
            <div className="pt-2 border-t border-white/10">
              <button
                onClick={() => setAutoRotate(!autoRotate)}
                className={`w-full py-3.5 px-4 font-display text-sm font-black tracking-wider uppercase border rounded-sm flex items-center justify-center space-x-2 transition-all ${
                  autoRotate
                    ? 'bg-white/15 text-[#F2EEE8] border-white/30'
                    : 'bg-black/60 text-[#8E8A85] border-white/10 hover:text-white'
                }`}
              >
                <RotateCw className={`w-4 h-4 ${autoRotate ? 'animate-spin-slow text-[#C41616]' : ''}`} />
                <span>{autoRotate ? 'TURNTABLE: ON' : 'TURNTABLE: PAUSED'}</span>
              </button>
            </div>

            {/* Quick Spec Badge */}
            <div className="bg-black/40 border border-white/5 p-4 rounded-sm">
              <span className="text-[10px] font-mono text-[#C41616] uppercase block mb-1">
                BATCH PURITY
              </span>
              <p className="text-xs text-[#8E8A85] leading-relaxed">
                Zero artificial thickeners or water dilution. Suspended solids maintain 100% natural buoyancy.
              </p>
            </div>
          </div>

          {/* Center Column: The Photorealistic 3D Bottle Stage */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative min-h-[500px] sm:min-h-[620px] order-1 lg:order-2">
            
            {/* 3D Bottle Canvas */}
            <div className="relative z-10">
              <ThreeBottleCanvas
                size="hero"
                interactive={true}
                autoRotate={autoRotate}
                autoRotateSpeed={0.8}
                lightingPreset={activePreset}
                showParticles={true}
                showControls={false}
              />
            </div>

            {/* Hotspot Toggle Selector Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 z-20">
              {hotspots.map((hs) => (
                <button
                  key={hs.id}
                  onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wider uppercase border transition-all ${
                    activeHotspot === hs.id
                      ? 'bg-[#C41616] text-black border-[#C41616] font-bold shadow-[0_0_15px_#C41616]'
                      : 'bg-black/80 text-[#8E8A85] border-white/15 hover:text-white'
                  }`}
                >
                  0{hs.id}. {hs.title.split(' ')[0]}
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Hotspot Details & Instant Add Action */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-6 order-3">
            
            {/* Active Feature Deep Dive Card */}
            <div className="bg-black/80 border border-white/10 p-5 rounded-sm shadow-xl min-h-[220px] flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-[0.3em] text-[#C41616] uppercase font-bold block mb-1">
                  COMPONENT ANALYSIS
                </span>
                
                {activeHotspot ? (
                  <div>
                    <h4 className="font-display text-xl font-black text-[#F2EEE8] uppercase mb-1">
                      {hotspots.find(h => h.id === activeHotspot)?.title}
                    </h4>
                    <span className="text-[10px] font-mono text-[#8E8A85] block mb-3">
                      {hotspots.find(h => h.id === activeHotspot)?.subtitle}
                    </span>
                    <p className="text-xs text-[#F2EEE8]/80 leading-relaxed font-sans">
                      {hotspots.find(h => h.id === activeHotspot)?.desc}
                    </p>
                  </div>
                ) : (
                  <div>
                    <h4 className="font-display text-xl font-black text-[#F2EEE8] uppercase mb-1">
                      BLAZE 250 ML BOTTLE
                    </h4>
                    <span className="text-[10px] font-mono text-[#8E8A85] block mb-3">
                      CLICK HOTSPOTS OR DRAG 3D
                    </span>
                    <p className="text-xs text-[#8E8A85] leading-relaxed font-sans">
                      Click and drag across the bottle to rotate 360° in full 3D space. Inspect the amber glass, suspended chili seeds, and embossed label.
                    </p>
                  </div>
                )}
              </div>

              <div className="border-t border-white/10 pt-3 flex items-center justify-between text-[10px] font-mono text-[#8E8A85]">
                <span>HEIGHT: 240 MM</span>
                <span>VOL: 250 ML</span>
              </div>
            </div>

            {/* Direct Add From 3D View */}
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#8E8A85] block uppercase">
                    CURRENT BATCH PRICE
                  </span>
                  <span className="font-display text-3xl font-black text-[#F2EEE8]">
                    ₹699
                  </span>
                </div>
                <span className="text-xs font-mono text-emerald-400">
                  IN STOCK • DISPATCH TODAY
                </span>
              </div>

              <button
                onClick={() => addToCart(PRODUCTS[0], 1)}
                className="w-full py-4 bg-[#C41616] hover:bg-[#a61313] text-black font-display text-xl font-black tracking-wider uppercase transition-all duration-300 flex items-center justify-center space-x-2 shadow-[0_0_25px_rgba(196,22,22,0.4)]"
                data-cursor="cta"
              >
                <Flame className="w-4 h-4" />
                <span>ADD 3D BLAZE TO CART</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
