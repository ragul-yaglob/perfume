import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Sparkles, Compass } from 'lucide-react';
import { AmbientSmokeCanvas } from '../../components/AmbientSmoke/AmbientSmokeCanvas';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';

interface HeroSectionProps {
  introFinished: boolean;
  onEnter3DShop?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ introFinished, onEnter3DShop }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);

  const { openProductModal } = useCart();
  const featuredProduct = PRODUCTS[0];

  useEffect(() => {
    if (!introFinished) return;

    const ctx = gsap.context(() => {
      // Background slow cinematic zoom
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { scale: 1.15, filter: 'brightness(0.6)' },
          { scale: 1.02, filter: 'brightness(0.85)', duration: 3.5, ease: 'power2.out' }
        );
      }

      // Staggered reveal timeline
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 35, filter: 'blur(8px)', letterSpacing: '0.35em' },
        { opacity: 1, y: 0, filter: 'blur(0px)', letterSpacing: '0.22em', duration: 1.2, ease: 'power3.out' }
      )
        .fromTo(
          taglineRef.current,
          { opacity: 0, y: 20, letterSpacing: '0.3em' },
          { opacity: 1, y: 0, letterSpacing: '0.25em', duration: 0.9, ease: 'power2.out' },
          '-=0.7'
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 15 },
          { opacity: 0.85, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.5'
        )
        .fromTo(
          ctaGroupRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
          '-=0.4'
        )
        .fromTo(
          scrollIndicatorRef.current,
          { opacity: 0, y: 10 },
          { opacity: 0.75, y: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.3'
        );

      // Interactive mouse parallax tilt on the hero background image
      const handleMouseMove = (e: MouseEvent) => {
        if (!bgImageRef.current) return;
        const normX = (e.clientX / window.innerWidth - 0.5) * 2;
        const normY = (e.clientY / window.innerHeight - 0.5) * 2;
        gsap.to(bgImageRef.current, {
          x: -normX * 18,
          y: -normY * 18,
          duration: 1.5,
          ease: 'power2.out',
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, heroRef);

    return () => ctx.revert();
  }, [introFinished]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative w-full h-[100svh] min-h-[640px] flex items-center justify-center overflow-hidden select-none"
    >
      {/* 1. Cinematic Background Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src="/images/hero-bg.jpg"
          alt="AURELLE Luxury Perfume Flacon with Dramatic Smoke and Gold Lighting"
          className="w-full h-full object-cover object-center scale-105"
        />

        {/* Video layer if present */}
        <video
          src="/videos/hero-perfume.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen pointer-events-none"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />

        {/* Multi-layered Cinematic Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-brand-black/70 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(8,8,8,0.88) 90%)',
          }}
        />

        {/* Golden Warm Ambient Lighting Shimmer */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-25 mix-blend-screen"
          style={{
            background:
              'radial-gradient(circle, rgba(214, 180, 119, 0.35) 0%, rgba(166, 106, 39, 0.15) 50%, transparent 70%)',
            filter: 'blur(90px)',
          }}
        />
      </div>

      {/* 2. Interactive Canvas Smoke & Golden Dust Atmosphere */}
      <AmbientSmokeCanvas
        className="z-10 opacity-75"
        tint="rgba(214, 180, 119,"
        particleCount={36}
      />

      {/* 3. Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center flex flex-col items-center mt-12 md:mt-16">
        {/* Sub-label */}
        <div className="flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Haute Parfumerie &bull; Maison Fondée 2025</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        {/* Main Brand Title */}
        <h1
          ref={headlineRef}
          className="font-cormorant text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-brand-warm-white tracking-[0.22em] uppercase leading-none mb-4"
        >
          AURELLE
        </h1>

        {/* Tagline */}
        <p
          ref={taglineRef}
          className="text-xs sm:text-sm md:text-base font-manrope font-light text-brand-gold tracking-[0.25em] uppercase mb-4"
        >
          Every Scent Tells a Story.
        </p>

        {/* Editorial Subtitle */}
        <p
          ref={subtitleRef}
          className="text-xs sm:text-sm md:text-base font-manrope font-light text-brand-warm-white/80 max-w-lg mx-auto tracking-wider mb-8 md:mb-10 italic"
        >
          &ldquo;Discover the art of unforgettable fragrance, handcrafted from rare botanicals and sacred resins.&rdquo;
        </p>

        {/* CTA Group with 3D Virtual Shop Trigger */}
        <div
          ref={ctaGroupRef}
          className="flex flex-col sm:flex-row items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
        >
          {/* Main 3D Store Walk Experience */}
          {onEnter3DShop ? (
            <button
              onClick={onEnter3DShop}
              className="w-full sm:w-auto btn-luxury bg-brand-gold text-brand-black px-7 py-3.5 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-all shadow-xl shadow-brand-gold/15 flex items-center justify-center space-x-2"
            >
              <Compass className="w-4 h-4" />
              <span>Enter 3D Virtual Shop</span>
            </button>
          ) : (
            <button
              onClick={() => scrollToSection('virtual-boutique')}
              className="w-full sm:w-auto btn-luxury bg-brand-gold text-brand-black px-7 py-3.5 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-all shadow-xl shadow-brand-gold/15 flex items-center justify-center space-x-2"
            >
              <Compass className="w-4 h-4" />
              <span>Enter 3D Virtual Shop</span>
            </button>
          )}

          <button
            onClick={() => scrollToSection('collection')}
            className="w-full sm:w-auto btn-luxury border border-brand-gold/80 text-brand-warm-white hover:text-brand-gold hover:border-brand-gold px-7 py-3.5 text-xs font-manrope font-medium tracking-[0.25em] uppercase transition-all backdrop-blur-sm"
          >
            Explore Collection
          </button>

          <button
            onClick={() => scrollToSection('storytelling')}
            className="w-full sm:w-auto border border-white/20 hover:border-brand-gold/50 text-brand-muted hover:text-brand-warm-white px-6 py-3.5 text-xs font-manrope tracking-[0.2em] uppercase transition-all"
          >
            Our Story
          </button>
        </div>
      </div>

      {/* 4. Bottom Scroll Indicator */}
      <div
        ref={scrollIndicatorRef}
        onClick={() => scrollToSection('virtual-boutique')}
        className="absolute bottom-6 md:bottom-8 z-20 flex flex-col items-center cursor-pointer group"
        aria-label="Scroll to 3D boutique"
      >
        <span className="text-[9px] font-manrope tracking-[0.3em] text-brand-muted/80 uppercase group-hover:text-brand-gold transition-colors mb-2">
          Step Inside 3D Maison
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 group-hover:border-brand-gold/50 flex items-start justify-center p-1 transition-colors">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-brand-gold"
          />
        </div>
      </div>
    </section>
  );
};
