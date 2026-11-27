import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShoppingBag, Sparkles, Layers, ShieldCheck, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export const FeaturedProduct: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const product = PRODUCTS[0]; // Aurelle Noir
  const { openProductModal, addToCart } = useCart();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Background subtle lighting shift
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          x: 40,
          y: -30,
          scale: 1.25,
          duration: 9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // ScrollTrigger for central bottle and columns
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        bottleRef.current,
        { opacity: 0, scale: 0.9, y: 45 },
        { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      )
        .fromTo(
          leftColRef.current,
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 1.0, ease: 'power2.out' },
          '-=0.85'
        )
        .fromTo(
          rightColRef.current,
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 1.0, ease: 'power2.out' },
          '-=0.85'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="featured"
      ref={sectionRef}
      className="relative w-full py-24 md:py-36 bg-gradient-to-b from-brand-black via-brand-charcoal to-brand-black overflow-hidden border-t border-brand-border/20"
    >
      {/* Golden Halo Ambient Light */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 180, 119, 0.16) 0%, rgba(166, 106, 39, 0.05) 50%, transparent 70%)',
          filter: 'blur(110px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Pre-heading */}
        <div className="text-center mb-16 md:mb-20">
          <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Masterpiece Flacon</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-cormorant text-4xl md:text-5xl lg:text-6xl text-brand-warm-white tracking-[0.15em] font-light uppercase">
            AURELLE NOIR
          </h2>
          <p className="text-xs font-manrope text-brand-muted tracking-[0.2em] uppercase mt-2">
            The Quintessence of Nocturnal Oud & Sacred Amber
          </p>
        </div>

        {/* 3-Column Luxury Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* LEFT: Fragrance Overview & Narrative (Cols 1-4) */}
          <div ref={leftColRef} className="lg:col-span-4 space-y-6 text-left">
            <div>
              <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
                Fragrance Family
              </span>
              <h3 className="font-cormorant text-2xl text-brand-warm-white tracking-wider">
                {product.category}
              </h3>
            </div>

            <p className="text-xs md:text-sm font-manrope text-brand-muted leading-relaxed">
              &ldquo;{product.description}&rdquo;
            </p>

            <div className="border-t border-b border-white/10 py-4 space-y-2">
              <div className="flex justify-between text-xs font-manrope">
                <span className="text-brand-muted">Concentration:</span>
                <span className="text-brand-gold font-medium">{product.concentration}</span>
              </div>
              <div className="flex justify-between text-xs font-manrope">
                <span className="text-brand-muted">Longevity:</span>
                <span className="text-brand-warm-white">{product.longevity}</span>
              </div>
              <div className="flex justify-between text-xs font-manrope">
                <span className="text-brand-muted">Character:</span>
                <span className="text-brand-warm-white">{product.character}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
              <button
                onClick={() => addToCart(product, 1, '100ml')}
                className="btn-luxury bg-brand-gold text-brand-black px-6 py-3.5 text-xs font-manrope font-semibold tracking-[0.22em] uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Acquire Flacon — {product.formattedPrice}</span>
              </button>
              <button
                onClick={() => openProductModal(product)}
                className="border border-white/20 hover:border-brand-gold text-brand-warm-white hover:text-brand-gold px-6 py-3 text-xs font-manrope tracking-[0.22em] uppercase transition-all flex items-center justify-center space-x-2"
              >
                <span>Full Olfactory Dossier</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* CENTER: Hero Flacon Visual with Glass Glow (Cols 5-8) */}
          <div ref={bottleRef} className="lg:col-span-4 flex flex-col items-center justify-center">
            <div className="relative group w-full max-w-sm aspect-[4/5] rounded-sm overflow-hidden border border-brand-border/40 shadow-2xl bg-gradient-to-b from-brand-charcoal to-brand-black cursor-pointer" onClick={() => openProductModal(product)}>
              <img
                src={product.image}
                alt="Aurelle Noir Perfume Bottle with Champagne Gold Cap"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60" />

              {/* Subtle dynamic light sheen overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-brand-gold/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Bottom Tag */}
              <div className="absolute bottom-4 inset-x-4 flex justify-between items-center text-[11px] font-manrope text-brand-gold bg-brand-black/75 backdrop-blur-md px-3.5 py-2 border border-white/10">
                <span className="tracking-[0.2em] uppercase font-semibold">Limited Reserve</span>
                <span className="text-brand-warm-white">{product.volume}</span>
              </div>
            </div>

            <p className="text-[10px] font-manrope text-brand-muted tracking-[0.25em] uppercase mt-3">
              Flacon: Faceted Crystal Flacon &bull; Champagne Gold Cap
            </p>
          </div>

          {/* RIGHT: Olfactory Pyramid & Ingredients (Cols 9-12) */}
          <div ref={rightColRef} className="lg:col-span-4 space-y-5">
            <div className="flex items-center space-x-2 text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase">
              <Layers className="w-4 h-4" />
              <span>Scent Architecture</span>
            </div>

            {/* Note Cards */}
            <div className="space-y-3.5">
              {/* Top Notes */}
              <div className="luxury-glass p-4 rounded-sm border border-white/5 hover:border-brand-gold/40 transition-colors group">
                <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
                  Top Notes &bull; The Opening (0-30 min)
                </span>
                <p className="font-cormorant text-lg text-brand-warm-white group-hover:text-brand-gold transition-colors">
                  {product.notes.top.join(' • ')}
                </p>
                <p className="text-[11px] font-manrope text-brand-muted mt-1 leading-relaxed">
                  Sparkling Calabrian bergamot infused with royal saffron and crisp pepper.
                </p>
              </div>

              {/* Heart Notes */}
              <div className="luxury-glass p-4 rounded-sm border border-white/5 hover:border-brand-gold/40 transition-colors group">
                <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
                  Heart Notes &bull; The Signature Soul (2-6 hrs)
                </span>
                <p className="font-cormorant text-lg text-brand-warm-white group-hover:text-brand-gold transition-colors">
                  {product.notes.heart.join(' • ')}
                </p>
                <p className="text-[11px] font-manrope text-brand-muted mt-1 leading-relaxed">
                  Smoked Cambodian agarwood fused with nocturnal Damask rose petals and supple leather.
                </p>
              </div>

              {/* Base Notes */}
              <div className="luxury-glass p-4 rounded-sm border border-white/5 hover:border-brand-gold/40 transition-colors group">
                <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
                  Base Notes &bull; The Lingering Echo (6-14+ hrs)
                </span>
                <p className="font-cormorant text-lg text-brand-warm-white group-hover:text-brand-gold transition-colors">
                  {product.notes.base.join(' • ')}
                </p>
                <p className="text-[11px] font-manrope text-brand-muted mt-1 leading-relaxed">
                  Aged Baltic golden amber, Mysore sandalwood, and dark bourbon vanilla caviar.
                </p>
              </div>
            </div>

            {/* Guarantee / Verification */}
            <div className="flex items-center space-x-3 text-xs font-manrope text-brand-muted pt-1">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0" />
              <span>Certified authentic extrait. Bottled in Grasse, France under IFRA standards.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
