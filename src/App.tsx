import React, { useState } from 'react';
import { useLenis } from './hooks/useLenis';
import { CartProvider } from './context/CartContext';
import { IntroSequence } from './components/Preloader/IntroSequence';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Navbar } from './components/Navbar/Navbar';
import { HeroSection } from './sections/HeroSection/HeroSection';
import { VirtualBoutiqueSection } from './sections/VirtualBoutiqueSection/VirtualBoutiqueSection';
import { FeaturedProduct } from './sections/FeaturedProduct/FeaturedProduct';
import { StorytellingSection } from './sections/StorytellingSection/StorytellingSection';
import { CollectionSection } from './sections/CollectionSection/CollectionSection';
import { ThreeDExperience } from './sections/ThreeDExperience/ThreeDExperience';
import { IngredientsSection } from './sections/IngredientsSection/IngredientsSection';
import { BrandStory } from './sections/BrandStory/BrandStory';
import { Testimonials } from './sections/Testimonials/Testimonials';
import { Newsletter } from './sections/Newsletter/Newsletter';
import { Footer } from './components/Footer/Footer';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { ProductModal } from './components/ProductModal/ProductModal';
import { SearchModal } from './components/SearchModal/SearchModal';

export const AppContent: React.FC = () => {
  const [introFinished, setIntroFinished] = useState<boolean>(false);
  const [isBoutiqueFullscreen, setIsBoutiqueFullscreen] = useState<boolean>(false);

  // Enable butter-smooth scrolling with Lenis
  useLenis(introFinished && !isBoutiqueFullscreen);

  return (
    <div className="relative min-h-screen bg-brand-black text-brand-warm-white selection:bg-brand-gold selection:text-brand-black overflow-x-hidden">
      {/* 1. Cinematic Intro Animation (0 - 4.5s GSAP timeline) */}
      {!introFinished && (
        <IntroSequence onComplete={() => setIntroFinished(true)} />
      )}

      {/* 2. Custom Subtle Luxury Cursor */}
      <CustomCursor />

      {/* 3. Subtle Film Grain Texture Overlay */}
      <div className="cinema-grain" aria-hidden="true" />

      {/* 4. Luxury Navigation */}
      <Navbar onEnter3DShop={() => setIsBoutiqueFullscreen(true)} />

      {/* 5. Main Content Landmark */}
      <main id="main-content">
        {/* Full-screen Cinematic Hero */}
        <HeroSection
          introFinished={introFinished}
          onEnter3DShop={() => setIsBoutiqueFullscreen(true)}
        />

        {/* 3D Virtual Flagship Boutique Showroom (Navigate, Pick to Carry Box, Bill & Exit) */}
        <VirtualBoutiqueSection
          isFullScreenMode={isBoutiqueFullscreen}
          onToggleFullScreen={() => setIsBoutiqueFullscreen(!isBoutiqueFullscreen)}
        />

        {/* Featured Product: Aurelle Noir */}
        <FeaturedProduct />

        {/* 5-Scene Scroll Storytelling Experience (Pinned via GSAP ScrollTrigger) */}
        <StorytellingSection />

        {/* Perfume Collection Grid */}
        <CollectionSection />

        {/* Dedicated Interactive 3D Perfume Bottle Experience */}
        <ThreeDExperience />

        {/* Ingredients Editorial Section */}
        <IngredientsSection />

        {/* Brand Story & Grasse Craftsmanship */}
        <BrandStory />

        {/* Testimonials */}
        <Testimonials />

        {/* Newsletter Subscription */}
        <Newsletter />
      </main>

      {/* 6. Footer */}
      <Footer />

      {/* 7. Drawers & Modals */}
      <CartDrawer />
      <ProductModal />
      <SearchModal />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
