import React, { useState, useRef, Suspense } from 'react';
import { PerfumeScene } from '../../three/Scene/PerfumeScene';
import { RotateCcw, Play, Pause, Sun, Moon, Sparkles, ShoppingBag, Eye } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';

export const ThreeDExperience: React.FC = () => {
  const [selectedFragranceId, setSelectedFragranceId] = useState<string>('aurelle-noir');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [lightingPreset, setLightingPreset] = useState<'noir' | 'golden' | 'studio'>('noir');
  const resetFnRef = useRef<(() => void) | null>(null);

  const { addToCart, openProductModal } = useCart();

  const activeProduct =
    PRODUCTS.find((p) => p.id === selectedFragranceId) || PRODUCTS[0];

  const handleReset = () => {
    if (resetFnRef.current) {
      resetFnRef.current();
    }
  };

  return (
    <section
      id="threed-experience"
      className="relative w-full min-h-[100svh] py-24 md:py-32 bg-gradient-to-b from-brand-black via-[#0d0d0d] to-brand-black flex flex-col justify-between overflow-hidden select-none border-t border-brand-border/20"
    >
      {/* Background Decorative Lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 180, 119, 0.25) 0%, rgba(166, 106, 39, 0.08) 50%, transparent 70%)',
          filter: 'blur(110px)',
        }}
      />

      {/* Top Header & Context */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full text-center relative z-20 mb-4">
        <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive 3D Atelier</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>
        <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.15em] font-light uppercase">
          EXPLORE THE FLACON
        </h2>
        <p className="text-xs md:text-sm font-manrope text-brand-muted tracking-wider max-w-lg mx-auto mt-2">
          Examine the optical crystal flacon, refraction of golden extraits, and hand-polished champagne gold cap in 360-degree real-time 3D.
        </p>
      </div>

      {/* Main 3D Canvas Area */}
      <div className="relative w-full h-[55vh] md:h-[65vh] min-h-[380px] max-w-6xl mx-auto z-10">
        <Suspense
          fallback={
            <div className="w-full h-full flex flex-col items-center justify-center text-brand-gold font-manrope text-xs tracking-[0.25em]">
              <Sparkles className="w-6 h-6 animate-spin mb-3 text-brand-gold" />
              <span>INITIALIZING 3D OPTICAL SHADERS...</span>
            </div>
          }
        >
          <PerfumeScene
            fragranceId={selectedFragranceId}
            autoRotate={autoRotate}
            lightingPreset={lightingPreset}
            onResetControls={(fn) => {
              resetFnRef.current = fn;
            }}
          />
        </Suspense>

        {/* Floating Hint Pill */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-brand-black/75 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-[10px] font-manrope tracking-[0.25em] text-brand-muted uppercase pointer-events-none">
          Drag to Orbit &bull; Scroll to Zoom &bull; Touch Friendly
        </div>

        {/* Floating Active Product Info Card (Desktop Left) */}
        <div className="hidden lg:block absolute bottom-8 left-6 max-w-xs luxury-glass p-5 rounded-sm border border-brand-border/50 text-left">
          <span className="text-[10px] font-manrope tracking-[0.2em] text-brand-gold uppercase block mb-1">
            Active Flacon
          </span>
          <h4 className="font-cormorant text-2xl text-brand-warm-white uppercase">
            {activeProduct.name}
          </h4>
          <p className="text-xs font-manrope text-brand-muted mt-1 leading-relaxed">
            {activeProduct.shortDescription}
          </p>
          <div className="flex items-center justify-between border-t border-white/10 pt-3 mt-3">
            <span className="font-manrope text-sm font-semibold text-brand-gold">
              {activeProduct.formattedPrice}
            </span>
            <button
              onClick={() => addToCart(activeProduct, 1, '100ml')}
              className="text-xs font-manrope tracking-wider text-brand-black bg-brand-gold hover:bg-brand-gold-light px-3 py-1.5 uppercase font-medium transition-colors"
            >
              Add to Box
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Interactive HUD Controls */}
      <div className="max-w-5xl mx-auto px-6 w-full relative z-20 mt-4 space-y-4">
        {/* Fragrance Liquid Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
          {PRODUCTS.map((prod) => (
            <button
              key={prod.id}
              onClick={() => setSelectedFragranceId(prod.id)}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-full text-xs font-manrope tracking-[0.18em] uppercase border transition-all ${
                selectedFragranceId === prod.id
                  ? 'border-brand-gold bg-brand-gold/15 text-brand-gold font-medium scale-105'
                  : 'border-white/10 text-brand-muted hover:border-white/30 hover:text-brand-warm-white'
              }`}
            >
              {/* Color swatch dot */}
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: prod.accentColor }}
              />
              <span>{prod.name.replace('AURELLE ', '')}</span>
            </button>
          ))}
        </div>

        {/* View & Lighting Control Bar */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-manrope">
          {/* Auto Rotate Toggle */}
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-sm border border-white/10 hover:border-brand-gold/50 text-brand-muted hover:text-brand-warm-white transition-colors"
            aria-label="Toggle auto rotation"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="text-[11px] uppercase tracking-wider">
              {autoRotate ? 'Pause Rotation' : 'Auto Rotate'}
            </span>
          </button>

          {/* Reset Camera Button */}
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-sm border border-white/10 hover:border-brand-gold/50 text-brand-muted hover:text-brand-warm-white transition-colors"
            aria-label="Reset 3D camera"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="text-[11px] uppercase tracking-wider">Reset View</span>
          </button>

          {/* Lighting Mode Selector */}
          <div className="flex items-center border border-white/10 rounded-sm p-0.5 space-x-1 bg-brand-surface/40">
            <button
              onClick={() => setLightingPreset('noir')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-sm transition-all ${
                lightingPreset === 'noir'
                  ? 'bg-brand-gold text-brand-black font-semibold'
                  : 'text-brand-muted hover:text-brand-warm-white'
              }`}
            >
              Noir
            </button>
            <button
              onClick={() => setLightingPreset('golden')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-sm transition-all ${
                lightingPreset === 'golden'
                  ? 'bg-brand-gold text-brand-black font-semibold'
                  : 'text-brand-muted hover:text-brand-warm-white'
              }`}
            >
              Golden
            </button>
            <button
              onClick={() => setLightingPreset('studio')}
              className={`px-2.5 py-1 text-[10px] uppercase tracking-wider rounded-sm transition-all ${
                lightingPreset === 'studio'
                  ? 'bg-brand-gold text-brand-black font-semibold'
                  : 'text-brand-muted hover:text-brand-warm-white'
              }`}
            >
              Studio
            </button>
          </div>

          {/* Quick Dossier link */}
          <button
            onClick={() => openProductModal(activeProduct)}
            className="flex items-center space-x-1 px-3 py-1.5 text-[11px] font-manrope tracking-wider text-brand-gold hover:underline uppercase"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Full Specs</span>
          </button>
        </div>
      </div>
    </section>
  );
};
