import React, { useState } from 'react';
import { INGREDIENTS, Ingredient } from '../../data/ingredients';
import { Sparkles, MapPin, Compass } from 'lucide-react';

export const IngredientsSection: React.FC = () => {
  const [activeIngredient, setActiveIngredient] = useState<Ingredient>(INGREDIENTS[0]);

  return (
    <section
      id="ingredients"
      className="relative w-full py-28 md:py-36 bg-brand-black border-t border-brand-border/30 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
            <Compass className="w-3.5 h-3.5" />
            <span>Terroir & Olfactory Botania</span>
          </div>
          <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.12em] font-light uppercase">
            SACRED INGREDIENTS
          </h2>
          <p className="text-xs md:text-sm font-manrope text-brand-muted tracking-wider mt-3 leading-relaxed">
            From the wild agarwood groves of Southeast Asia to the twilight dawn harvests of Grasse, each note is harvested in its purest seasonal potency.
          </p>
        </div>

        {/* 6 Ingredient Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16">
          {INGREDIENTS.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveIngredient(item)}
              className={`group relative luxury-glass rounded-sm overflow-hidden border cursor-pointer transition-all duration-500 flex flex-col justify-between ${
                activeIngredient.id === item.id
                  ? 'border-brand-gold ring-1 ring-brand-gold/40 shadow-xl'
                  : 'border-white/10 hover:border-brand-gold/40'
              }`}
            >
              {/* Image with subtle zoom */}
              <div className="relative aspect-[16/10] overflow-hidden bg-brand-charcoal">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />

                {/* Tier Badge */}
                <div className="absolute top-3 left-3 text-[10px] font-manrope tracking-[0.2em] uppercase px-2.5 py-1 bg-brand-black/80 backdrop-blur-md text-brand-gold border border-white/10">
                  {item.tier}
                </div>

                {/* Origin Pin */}
                <div className="absolute bottom-3 left-3 flex items-center space-x-1.5 text-[10px] font-manrope text-brand-warm-white/90 bg-brand-black/60 backdrop-blur-sm px-2 py-0.5">
                  <MapPin className="w-3 h-3 text-brand-gold" />
                  <span>{item.origin}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5 md:p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center space-x-1.5 text-[10px] font-manrope tracking-[0.2em] text-brand-gold uppercase mb-1">
                    <Sparkles className="w-3 h-3" />
                    <span>{item.role}</span>
                  </div>
                  <h3 className="font-cormorant text-2xl text-brand-warm-white group-hover:text-brand-gold transition-colors font-light">
                    {item.name}
                  </h3>
                  <p className="text-[11px] font-manrope text-brand-muted/70 italic mt-0.5">
                    {item.latinName}
                  </p>
                </div>

                <p className="text-xs font-manrope text-brand-muted leading-relaxed line-clamp-3">
                  {item.description}
                </p>

                <div className="border-t border-white/10 pt-3">
                  <span className="text-[10px] font-manrope text-brand-gold/90 uppercase tracking-wider block">
                    Olfactory Facet:
                  </span>
                  <span className="text-xs font-manrope text-brand-warm-white/90">
                    {item.olfactiveProfile}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Terroir Guarantee Banner */}
        <div className="p-8 luxury-glass rounded-sm border border-brand-border/40 text-center max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left space-y-1">
            <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase block">
              Ethical Sourcing & Terroir Charter
            </span>
            <h4 className="font-cormorant text-2xl text-brand-warm-white font-light">
              100% Traceable Wild Botanicals
            </h4>
            <p className="text-xs font-manrope text-brand-muted max-w-lg leading-relaxed">
              Every drop is distilled from certified sustainable crops, preserving ancient agarwood forests and supporting generational flower farming families in Grasse.
            </p>
          </div>
          <div className="shrink-0">
            <span className="px-5 py-2.5 border border-brand-gold text-brand-gold text-xs font-manrope tracking-[0.2em] uppercase rounded-full">
              IFRA Certified &bull; Vegan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
