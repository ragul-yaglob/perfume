import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { PRODUCTS } from '../../data/products';
import { motion, AnimatePresence } from 'framer-motion';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeSearch, openProductModal } = useCart();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return PRODUCTS;
    const q = query.toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchNotes = [
        ...p.notes.top,
        ...p.notes.heart,
        ...p.notes.base,
      ].some((note) => note.toLowerCase().includes(q));
      return matchName || matchCat || matchDesc || matchNotes;
    });
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-brand-black/90 backdrop-blur-md"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            className="relative z-10 w-full max-w-2xl luxury-glass border border-brand-border p-6 md:p-8 rounded-sm shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-6">
              <div className="flex items-center space-x-3 w-full">
                <Search className="w-5 h-5 text-brand-gold stroke-[1.5]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by fragrance, note (oud, rose, amber), or category..."
                  className="w-full bg-transparent text-base md:text-lg text-brand-warm-white placeholder:text-brand-muted/60 focus:outline-none font-manrope font-light"
                />
              </div>
              <button
                onClick={closeSearch}
                className="text-brand-muted hover:text-brand-warm-white p-1 ml-2 transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Note Tags */}
            <div className="flex items-center flex-wrap gap-2 mb-6">
              <span className="text-[11px] font-manrope tracking-wider text-brand-muted uppercase mr-2">
                Popular Notes:
              </span>
              {['Oud', 'Damask Rose', 'Amber', 'Cardamom', 'Vanilla', 'Aquatic'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setQuery(tag)}
                  className="text-[11px] font-manrope tracking-wider px-2.5 py-1 rounded-full border border-white/10 hover:border-brand-gold/50 text-brand-muted hover:text-brand-gold transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Results List */}
            <div className="max-h-[50vh] overflow-y-auto space-y-4 pr-1">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12 text-brand-muted font-manrope text-sm">
                  No fragrances found matching &quot;{query}&quot;. Try exploring &quot;Oud&quot; or &quot;Amber&quot;.
                </div>
              ) : (
                filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      closeSearch();
                      openProductModal(product);
                    }}
                    className="group flex items-center justify-between p-3 rounded-sm border border-white/5 hover:border-brand-gold/30 hover:bg-white/[0.02] cursor-pointer transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-14 h-14 object-cover rounded-sm border border-white/10 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div>
                        <h4 className="font-cormorant text-lg text-brand-warm-white group-hover:text-brand-gold transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-xs font-manrope text-brand-muted">
                          {product.category} &bull; {product.volume}
                        </p>
                        <p className="text-[11px] font-manrope text-brand-gold/80 mt-0.5">
                          Notes: {product.notes.heart.slice(0, 2).join(', ')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 text-right">
                      <span className="font-manrope text-sm text-brand-gold font-medium">
                        {product.formattedPrice}
                      </span>
                      <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-gold group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
