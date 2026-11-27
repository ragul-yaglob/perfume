import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { Sparkles, SlidersHorizontal } from 'lucide-react';

export const CollectionSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Woody Oud', 'Warm Spicy', 'Floral Fresh', 'Fresh Aquatic'];

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="collection"
      className="relative w-full py-28 md:py-36 bg-brand-black border-t border-brand-border/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The Fragrance Wardrobe</span>
            </div>
            <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.12em] font-light uppercase">
              HAUTE COLLECTION
            </h2>
            <p className="text-xs md:text-sm font-manrope text-brand-muted tracking-wider mt-2 max-w-md">
              Four distinct olfactory chapters, extracted in 30% pure perfume oil concentration in Grasse, France.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center flex-wrap gap-2 mt-6 md:mt-0">
            <span className="hidden sm:inline-flex items-center text-[11px] font-manrope text-brand-muted uppercase tracking-wider mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-1" />
              Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-manrope tracking-[0.18em] uppercase py-2 px-4 rounded-full border transition-all ${
                  selectedCategory === cat
                    ? 'border-brand-gold bg-brand-gold/15 text-brand-gold font-medium'
                    : 'border-white/10 text-brand-muted hover:border-white/30 hover:text-brand-warm-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Editorial Footnote */}
        <div className="mt-16 text-center">
          <p className="text-[11px] font-manrope text-brand-muted/70 tracking-[0.2em] uppercase">
            All flacons are hand-inspected, numbered and enclosed in soft black velvet cases.
          </p>
        </div>
      </div>
    </section>
  );
};
