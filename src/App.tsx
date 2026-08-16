import React from 'react';
import { CartProvider } from './context/CartContext';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { WarningSection } from './components/WarningSection';
import { ProductShowcase } from './components/ProductShowcase';
import { Interactive3DViewer } from './components/Interactive3DViewer';
import { NotForBoring } from './components/NotForBoring';
import { BlazeEffect } from './components/BlazeEffect';
import { EditorialOrbit } from './components/EditorialOrbit';
import { IngredientSection } from './components/IngredientSection';
import { BrandStory } from './components/BrandStory';
import { HeatMeter } from './components/HeatMeter';
import { Testimonials } from './components/Testimonials';
import { ShopSection } from './components/ShopSection';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <CartProvider>
      <div className="relative min-h-screen bg-[#050505] text-[#F2EEE8] overflow-x-hidden selection:bg-[#C41616] selection:text-white">
        {/* Custom Desktop Interactive Cursor */}
        <CustomCursor />

        {/* Top Crimson Progress Bar */}
        <ScrollProgress />

        {/* Sticky Glass Navbar with Transparent-to-Blur Transition */}
        <Navbar />

        {/* Main Editorial Content Sequence */}
        <main>
          {/* 1. Cinematic 100vh Hero with Sequential Reveal */}
          <Hero />

          {/* 2. Warning Section: THIS CHANGES FOOD */}
          <WarningSection />

          {/* 3. Product Showcase: THE HEAT */}
          <ProductShowcase />

          {/* 3.5. Interactive 3D Culinary Lab Viewer */}
          <Interactive3DViewer />

          {/* 4. Macro Texture Impact: NOT FOR THE BORING */}
          <NotForBoring />

          {/* 5. The Blaze Effect: HEAT IN. FLAVOR OUT. */}
          <BlazeEffect />

          {/* 6. Editorial Arrangement: YOUR FOOD. OUR RULES. */}
          <EditorialOrbit />

          {/* 7. Ingredients: WHAT'S INSIDE */}
          <IngredientSection />

          {/* 8. Brand Manifesto: WE DIDN'T MAKE ANOTHER CHILI OIL. WE MADE BLAZE. */}
          <BrandStory />

          {/* 9. Interactive Scale: HOW HOT? */}
          <HeatMeter />

          {/* 10. Community Cult: CUSTOMER TESTIMONIALS */}
          <Testimonials />

          {/* 11. Core Storefront: READY TO BLAZE? */}
          <ShopSection />

          {/* 12. Final Dramatic Advertising Frame: PUT SOME FIRE ON IT */}
          <FinalCTA />
        </main>

        {/* Minimal Black Luxury Footer */}
        <Footer />

        {/* Interactive E-commerce Overlays */}
        <CartDrawer />
        <CheckoutModal />
      </div>
    </CartProvider>
  );
}
