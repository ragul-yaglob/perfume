import React from 'react';
import { Sparkles, Award, Shield, Compass } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section
      id="brand-story"
      className="relative w-full py-28 md:py-36 bg-gradient-to-b from-brand-black via-brand-charcoal to-brand-black border-t border-brand-border/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Editorial Eyebrow */}
        <div className="text-center mb-16 md:mb-24">
          <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Maison Philosophy</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-6xl md:text-7xl text-brand-warm-white tracking-[0.12em] font-light uppercase max-w-4xl mx-auto leading-tight">
            MORE THAN A FRAGRANCE. <br />
            <span className="gold-gradient-text italic font-normal">AN IDENTITY.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base font-manrope text-brand-muted tracking-wider max-w-2xl mx-auto mt-6 leading-relaxed">
            &ldquo;At AURELLE, every fragrance is an expression of individuality, craftsmanship and timeless elegance. We bring together carefully selected fragrance notes to create experiences that remain unforgettable.&rdquo;
          </p>
        </div>

        {/* Editorial Split Imagery & Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20">
          {/* LEFT: Craftsmanship Photography */}
          <div className="lg:col-span-7 relative group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-brand-border/40 shadow-2xl bg-brand-surface">
              <img
                src="/images/story/craftsmanship.jpg"
                alt="Master perfumer formulating artisanal fragrance in Grasse"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block mb-1">
                    Grasse Atelier, France
                  </span>
                  <p className="font-cormorant text-2xl text-brand-warm-white font-light">
                    The Alchemy of Aged Extracts
                  </p>
                </div>
                <span className="text-[10px] font-manrope tracking-[0.2em] text-brand-muted uppercase hidden sm:block">
                  Hand-macerated for 120 Days
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: The 3 Core Pillars */}
          <div className="lg:col-span-5 space-y-6">
            <div className="luxury-glass p-6 rounded-sm border border-white/5 space-y-2">
              <div className="flex items-center space-x-3 text-brand-gold">
                <Compass className="w-5 h-5 stroke-[1.5]" />
                <h4 className="font-cormorant text-xl tracking-wider text-brand-warm-white uppercase">
                  01. Artisanal Terroir
                </h4>
              </div>
              <p className="text-xs font-manrope text-brand-muted leading-relaxed">
                We believe exceptional perfumery begins at the soil. We partner directly with generational farmers who harvest wild agarwood, dawn roses, and ancient resins under ethical stewardship.
              </p>
            </div>

            <div className="luxury-glass p-6 rounded-sm border border-white/5 space-y-2">
              <div className="flex items-center space-x-3 text-brand-gold">
                <Award className="w-5 h-5 stroke-[1.5]" />
                <h4 className="font-cormorant text-xl tracking-wider text-brand-warm-white uppercase">
                  02. 30% Pure Extrait
                </h4>
              </div>
              <p className="text-xs font-manrope text-brand-muted leading-relaxed">
                Unlike diluted commercial eau de parfums, every Aurelle flacon is formulated in pure extrait de parfum strength (25% to 30%), ensuring uncompromised 14-hour longevity on skin.
              </p>
            </div>

            <div className="luxury-glass p-6 rounded-sm border border-white/5 space-y-2">
              <div className="flex items-center space-x-3 text-brand-gold">
                <Shield className="w-5 h-5 stroke-[1.5]" />
                <h4 className="font-cormorant text-xl tracking-wider text-brand-warm-white uppercase">
                  03. The Crystal Flacon
                </h4>
              </div>
              <p className="text-xs font-manrope text-brand-muted leading-relaxed">
                Hand-faceted crystal flacons with custom champagne gold collars. Built to endure as an heirloom object of desire upon any dressing table.
              </p>
            </div>
          </div>
        </div>

        {/* Master Perfumer Quote */}
        <div className="text-center border-t border-b border-white/10 py-10 max-w-2xl mx-auto">
          <p className="font-cormorant text-2xl md:text-3xl text-brand-warm-white/90 italic font-light">
            &ldquo;A fragrance is the most intimate form of memory. It lingers in rooms after you leave; it speaks before words are spoken.&rdquo;
          </p>
          <span className="block text-xs font-manrope tracking-[0.25em] text-brand-gold uppercase mt-4">
            Laurent Morvan &bull; Master Parfumeur, AURELLE
          </span>
        </div>
      </div>
    </section>
  );
};
