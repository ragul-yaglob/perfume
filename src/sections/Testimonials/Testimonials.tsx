import React from 'react';
import { TESTIMONIALS } from '../../data/testimonials';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative w-full py-28 md:py-36 bg-brand-black border-t border-brand-border/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Patron Reflections</span>
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.12em] font-light uppercase">
            VOICES OF ELEGANCE
          </h2>
          <p className="text-xs md:text-sm font-manrope text-brand-muted tracking-wider mt-2">
            Demonstration reflections from connoisseurs, collectors, and perfume patrons worldwide.
          </p>
        </div>

        {/* 3 Editorial Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="luxury-glass p-8 rounded-sm border border-brand-border/40 hover:border-brand-gold/60 transition-all duration-500 flex flex-col justify-between space-y-6 group hover:-translate-y-1"
            >
              <div className="space-y-4">
                {/* Top Quote Icon & 5 Stars */}
                <div className="flex items-center justify-between">
                  <Quote className="w-7 h-7 text-brand-gold/40 stroke-[1.2]" />
                  <div className="flex items-center space-x-1 text-brand-gold">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-brand-gold stroke-brand-gold" />
                    ))}
                  </div>
                </div>

                {/* Fragrance Purchased Badge */}
                <div className="inline-block text-[10px] font-manrope tracking-[0.2em] uppercase px-2.5 py-1 bg-brand-surface text-brand-gold border border-white/10 rounded-sm">
                  Acquired: {t.fragrancePurchased}
                </div>

                {/* Review Text */}
                <p className="font-cormorant text-lg md:text-xl text-brand-warm-white leading-relaxed italic font-light">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              {/* Author & Location */}
              <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-manrope text-sm font-semibold text-brand-warm-white group-hover:text-brand-gold transition-colors">
                    {t.author}
                  </h4>
                  <p className="text-[11px] font-manrope text-brand-muted">
                    {t.role} &bull; {t.location}
                  </p>
                </div>
                <div className="text-brand-gold/80" title="Verified Demonstration Patron">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Subtle Demonstration Disclaimer */}
        <div className="text-center mt-12">
          <span className="text-[10px] font-manrope text-brand-muted/60 uppercase tracking-[0.25em]">
            Demonstration Content &bull; Curated for AURELLE Haute Parfumerie
          </span>
        </div>
      </div>
    </section>
  );
};
