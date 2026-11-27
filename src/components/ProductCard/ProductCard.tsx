import React from 'react';
import { ShoppingBag, Eye, Sparkles } from 'lucide-react';
import { PerfumeProduct } from '../../data/products';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: PerfumeProduct;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProductModal, addToCart } = useCart();

  return (
    <div className="group relative bg-brand-surface/40 border border-brand-border/40 rounded-sm overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-brand-gold/60 hover:shadow-2xl hover:shadow-brand-gold/5">
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/5] overflow-hidden bg-brand-charcoal cursor-pointer" onClick={() => openProductModal(product)}>
        {/* Product Image with Hover Scale */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-108"
          loading="lazy"
        />

        {/* Subtle Ambient Gold Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-black/30 opacity-70 group-hover:opacity-40 transition-opacity duration-500" />
        <div className="absolute inset-0 bg-brand-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />

        {/* Volume & Concentration Badge */}
        <div className="absolute top-3 left-3 text-[10px] font-manrope tracking-[0.2em] uppercase px-2 py-0.5 bg-brand-black/75 backdrop-blur-md text-brand-gold border border-white/10">
          {product.volume}
        </div>

        {/* Quick View Hover Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            openProductModal(product);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-brand-black/70 backdrop-blur-md text-brand-warm-white/80 hover:text-brand-gold border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
          aria-label={`Quick view ${product.name}`}
        >
          <Eye className="w-4 h-4" />
        </button>

        {/* Top Note Glimpse on Hover */}
        <div className="absolute bottom-3 inset-x-3 text-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          <span className="text-[10px] font-manrope tracking-[0.25em] text-brand-gold bg-brand-black/85 backdrop-blur-md py-1 px-3 border border-brand-gold/30 uppercase inline-block">
            {product.notes.heart[0]} &bull; {product.notes.base[0]}
          </span>
        </div>
      </div>

      {/* Bottom Content Container */}
      <div className="p-5 md:p-6 flex flex-col justify-between flex-1 space-y-4">
        <div>
          {/* Category */}
          <div className="flex items-center space-x-1.5 text-[10px] font-manrope tracking-[0.25em] text-brand-gold uppercase mb-1">
            <Sparkles className="w-3 h-3" />
            <span>{product.category}</span>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => openProductModal(product)}
            className="font-cormorant text-2xl text-brand-warm-white hover:text-brand-gold transition-colors cursor-pointer font-light tracking-wide uppercase"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs font-manrope text-brand-muted line-clamp-2 mt-1.5 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Pricing & Actions */}
        <div className="border-t border-white/10 pt-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-manrope text-brand-muted block uppercase tracking-wider">
              Price
            </span>
            <span className="font-manrope text-base font-semibold text-brand-gold">
              {product.formattedPrice}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => openProductModal(product)}
              className="text-xs font-manrope tracking-wider text-brand-warm-white/80 hover:text-brand-gold py-2 px-3 border border-white/10 hover:border-brand-gold/40 transition-colors uppercase text-[11px]"
            >
              Details
            </button>
            <button
              onClick={() => addToCart(product, 1, '100ml')}
              className="btn-luxury bg-brand-gold text-brand-black p-2.5 rounded-sm hover:bg-brand-gold-light transition-colors flex items-center justify-center"
              aria-label={`Add ${product.name} to cart`}
            >
              <ShoppingBag className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
