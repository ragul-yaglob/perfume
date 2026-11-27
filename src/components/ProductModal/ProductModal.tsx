import React, { useState } from 'react';
import { X, Plus, Minus, Sparkles, Check, Clock, Wind, Award } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPriceINR } from '../../utils/media';

export const ProductModal: React.FC = () => {
  const { selectedProduct, closeProductModal, addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<'100ml' | '50ml'>('100ml');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [addedNotice, setAddedNotice] = useState(false);

  const currentPrice = selectedProduct
    ? selectedSize === '100ml'
      ? selectedProduct.price
      : Math.round(selectedProduct.price * 0.72)
    : 0;

  const images = selectedProduct
    ? [
        selectedProduct.image,
        '/images/products/noir-closeup.jpg',
        '/images/products/cap-macro.jpg',
      ]
    : [];

  const handleAddToCart = () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct, quantity, selectedSize);
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2000);
  };

  const handleBuyNow = () => {
    if (!selectedProduct) return;
    addToCart(selectedProduct, quantity, selectedSize);
    closeProductModal();
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProductModal}
            className="fixed inset-0 bg-brand-black/90 backdrop-blur-md"
          />

          {/* Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 w-full max-w-4xl bg-brand-black border border-brand-border rounded-sm shadow-2xl overflow-hidden max-h-[90vh] flex flex-col md:flex-row"
          >
            {/* Close button */}
            <button
              onClick={closeProductModal}
              className="absolute top-4 right-4 z-20 text-brand-muted hover:text-brand-warm-white p-2 rounded-full bg-black/40 backdrop-blur-sm transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* LEFT: Image Gallery */}
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col items-center justify-center bg-brand-charcoal/40 border-b md:border-b-0 md:border-r border-white/10 relative">
              {/* Main Visual */}
              <div className="relative w-full aspect-square max-w-sm rounded-sm overflow-hidden mb-4 border border-white/5">
                <img
                  src={images[activeImageIndex]}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover object-center transition-all duration-700 hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 text-[10px] font-manrope tracking-[0.25em] bg-brand-black/80 text-brand-gold px-2.5 py-1 border border-brand-gold/30 uppercase">
                  {selectedProduct.concentration}
                </span>
              </div>

              {/* Thumbnail Pickers */}
              <div className="flex space-x-3">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`w-14 h-14 rounded-sm overflow-hidden border transition-all ${
                      activeImageIndex === idx
                        ? 'border-brand-gold ring-1 ring-brand-gold/50 scale-105'
                        : 'border-white/15 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail view" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* RIGHT: Olfactory Specs & Purchasing */}
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                {/* Category & Tagline */}
                <div className="flex items-center space-x-2 text-[11px] font-manrope tracking-[0.25em] text-brand-gold uppercase mb-1">
                  <span>{selectedProduct.category}</span>
                  <span>&bull;</span>
                  <span>{selectedProduct.details.origin}</span>
                </div>

                {/* Title */}
                <h2 className="font-cormorant text-3xl md:text-4xl text-brand-warm-white tracking-[0.1em] font-light mb-2">
                  {selectedProduct.name}
                </h2>

                {/* Price */}
                <div className="flex items-baseline space-x-3 mb-4">
                  <span className="text-2xl font-manrope font-semibold text-brand-gold">
                    {formatPriceINR(currentPrice)}
                  </span>
                  <span className="text-xs font-manrope text-brand-muted">
                    Taxes & white-glove courier included
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs font-manrope text-brand-muted leading-relaxed mb-6">
                  {selectedProduct.description}
                </p>

                {/* Olfactory Pyramid (Notes breakdown) */}
                <div className="bg-brand-surface/60 border border-white/5 p-4 rounded-sm mb-6 space-y-2.5">
                  <div className="flex items-start text-xs font-manrope">
                    <span className="w-16 font-semibold text-brand-gold uppercase text-[10px] tracking-wider pt-0.5">
                      Top Notes:
                    </span>
                    <span className="text-brand-warm-white/90 flex-1">
                      {selectedProduct.notes.top.join(' • ')}
                    </span>
                  </div>
                  <div className="flex items-start text-xs font-manrope">
                    <span className="w-16 font-semibold text-brand-gold uppercase text-[10px] tracking-wider pt-0.5">
                      Heart:
                    </span>
                    <span className="text-brand-warm-white/90 flex-1">
                      {selectedProduct.notes.heart.join(' • ')}
                    </span>
                  </div>
                  <div className="flex items-start text-xs font-manrope">
                    <span className="w-16 font-semibold text-brand-gold uppercase text-[10px] tracking-wider pt-0.5">
                      Base:
                    </span>
                    <span className="text-brand-warm-white/90 flex-1">
                      {selectedProduct.notes.base.join(' • ')}
                    </span>
                  </div>
                </div>

                {/* Fragrance Metrics Grid */}
                <div className="grid grid-cols-3 gap-2 mb-6 text-center">
                  <div className="border border-white/5 p-2 rounded-sm bg-brand-surface/30">
                    <Clock className="w-3.5 h-3.5 text-brand-gold mx-auto mb-1" />
                    <span className="block text-[9px] font-manrope text-brand-muted uppercase">
                      Longevity
                    </span>
                    <span className="text-[11px] font-manrope text-brand-warm-white">
                      {selectedProduct.longevity}
                    </span>
                  </div>
                  <div className="border border-white/5 p-2 rounded-sm bg-brand-surface/30">
                    <Wind className="w-3.5 h-3.5 text-brand-gold mx-auto mb-1" />
                    <span className="block text-[9px] font-manrope text-brand-muted uppercase">
                      Sillage
                    </span>
                    <span className="text-[11px] font-manrope text-brand-warm-white">
                      {selectedProduct.sillage}
                    </span>
                  </div>
                  <div className="border border-white/5 p-2 rounded-sm bg-brand-surface/30">
                    <Award className="w-3.5 h-3.5 text-brand-gold mx-auto mb-1" />
                    <span className="block text-[9px] font-manrope text-brand-muted uppercase">
                      Perfumer
                    </span>
                    <span className="text-[11px] font-manrope text-brand-warm-white">
                      {selectedProduct.details.perfumer}
                    </span>
                  </div>
                </div>

                {/* Volume Selection */}
                <div className="mb-6">
                  <label className="block text-[11px] font-manrope tracking-[0.2em] text-brand-muted uppercase mb-2">
                    Select Flacon Size
                  </label>
                  <div className="flex space-x-3">
                    <button
                      onClick={() => setSelectedSize('100ml')}
                      className={`flex-1 py-2.5 px-4 text-xs font-manrope rounded-sm border transition-all text-center ${
                        selectedSize === '100ml'
                          ? 'border-brand-gold bg-brand-gold/10 text-brand-gold font-medium'
                          : 'border-white/10 text-brand-muted hover:border-white/30'
                      }`}
                    >
                      100ml Flacon ({selectedProduct.formattedPrice})
                    </button>
                    <button
                      onClick={() => setSelectedSize('50ml')}
                      className={`flex-1 py-2.5 px-4 text-xs font-manrope rounded-sm border transition-all text-center ${
                        selectedSize === '50ml'
                          ? 'border-brand-gold bg-brand-gold/10 text-brand-gold font-medium'
                          : 'border-white/10 text-brand-muted hover:border-white/30'
                      }`}
                    >
                      50ml Petite Flacon ({formatPriceINR(Math.round(selectedProduct.price * 0.72))})
                    </button>
                  </div>
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center space-x-4 mb-6">
                  <span className="text-[11px] font-manrope tracking-[0.2em] text-brand-muted uppercase">
                    Quantity
                  </span>
                  <div className="flex items-center border border-white/20 rounded-sm">
                    <button
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="px-3 py-1.5 text-brand-muted hover:text-brand-warm-white transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-4 text-xs font-manrope text-brand-warm-white font-medium">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      className="px-3 py-1.5 text-brand-muted hover:text-brand-warm-white transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3 pt-2">
                <div className="flex space-x-3">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn-luxury border border-brand-gold/80 text-brand-gold hover:bg-brand-gold hover:text-brand-black py-3.5 text-xs font-manrope font-semibold tracking-[0.22em] uppercase transition-all flex items-center justify-center space-x-2"
                  >
                    {addedNotice ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Flacon Box</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Add to Flacon Box</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleBuyNow}
                    className="flex-1 btn-luxury bg-brand-gold text-brand-black hover:bg-brand-gold-light py-3.5 text-xs font-manrope font-semibold tracking-[0.22em] uppercase transition-all"
                  >
                    Reserve Immediately
                  </button>
                </div>

                <p className="text-[10px] text-center text-brand-muted tracking-wider uppercase">
                  {selectedProduct.details.ingredientsNotice}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
