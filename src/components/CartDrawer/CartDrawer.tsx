import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { formatPriceINR } from '../../utils/media';
import confetti from 'canvas-confetti';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isCartOpen,
    closeCart,
    subtotal,
    shipping,
    total,
    openProductModal,
  } = useCart();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'success'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutStep('success');
      confetti({
        particleCount: 65,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#D6B477', '#E8CF9E', '#A66A27', '#ffffff'],
      });
    }, 1000);
  };

  const handleReset = () => {
    clearCart();
    setCheckoutStep('cart');
    closeCart();
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-brand-black/80 backdrop-blur-sm"
          />

          {/* Drawer panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            className="relative z-10 w-full max-w-md bg-brand-black border-l border-brand-border h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-brand-gold stroke-[1.5]" />
                <h3 className="font-cormorant text-2xl tracking-[0.18em] text-brand-warm-white uppercase">
                  Your Flacons
                </h3>
              </div>
              <button
                onClick={closeCart}
                className="text-brand-muted hover:text-brand-warm-white p-1 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            {checkoutStep === 'success' ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold/40 flex items-center justify-center text-brand-gold mb-2">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="font-cormorant text-3xl text-brand-warm-white tracking-[0.15em]">
                  RESERVATION CONFIRMED
                </h4>
                <p className="text-xs font-manrope text-brand-gold tracking-[0.2em] uppercase">
                  Order #AUR-{Math.floor(100000 + Math.random() * 900000)}
                </p>
                <p className="text-sm font-manrope text-brand-muted leading-relaxed max-w-xs">
                  {customerName ? `Thank you, ${customerName}. ` : 'Thank you. '}
                  Your bespoke luxury order is staged for artisanal bottling and white-glove dispatch.
                </p>
                <div className="bg-brand-surface border border-white/10 p-4 rounded-sm text-left w-full text-xs font-manrope text-brand-muted space-y-1.5">
                  <div className="flex justify-between">
                    <span>Demonstration Notice:</span>
                    <span className="text-brand-gold">Active Simulation</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Payment Gateway:</span>
                    <span>Stripe / Razorpay (Sandboxed)</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Courier:</span>
                    <span>Artisanal Courier with Cold-Chain</span>
                  </div>
                </div>
                <button
                  onClick={handleReset}
                  className="w-full bg-brand-gold text-brand-black py-3.5 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-colors mt-4"
                >
                  Return to Fragrance Salon
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-brand-muted/60">
                  <ShoppingBag className="w-6 h-6 stroke-[1]" />
                </div>
                <h4 className="font-cormorant text-2xl text-brand-warm-white tracking-widest uppercase">
                  Your Flacon Box Is Empty
                </h4>
                <p className="text-xs font-manrope text-brand-muted max-w-xs leading-relaxed">
                  Explore our signature collection of rare woody extraits and luminous floral elixirs to curate your bespoke olfactory wardrobe.
                </p>
                <button
                  onClick={closeCart}
                  className="mt-4 border border-brand-gold/60 text-brand-gold px-6 py-2.5 text-xs font-manrope tracking-[0.2em] uppercase hover:bg-brand-gold hover:text-brand-black transition-all"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              <>
                {/* Complimentary packaging banner */}
                <div className="bg-brand-surface/70 px-6 py-2.5 border-b border-white/5 flex items-center justify-between text-[11px] font-manrope">
                  <div className="flex items-center space-x-2 text-brand-gold">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Complimentary Bespoke Black-Box Packaging</span>
                  </div>
                  <span className="text-brand-muted">Included</span>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  {cart.map((item) => (
                    <div
                      key={`${item.product.id}-${item.size}`}
                      className="flex space-x-4 border-b border-white/5 pb-4 last:border-0"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        onClick={() => {
                          closeCart();
                          openProductModal(item.product);
                        }}
                        className="w-[72px] h-[80px] object-cover rounded-sm border border-white/10 cursor-pointer hover:opacity-85 transition-opacity"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4
                              onClick={() => {
                                closeCart();
                                openProductModal(item.product);
                              }}
                              className="font-cormorant text-lg text-brand-warm-white hover:text-brand-gold transition-colors cursor-pointer"
                            >
                              {item.product.name}
                            </h4>
                            <button
                              onClick={() => removeFromCart(item.product.id, item.size)}
                              className="text-brand-muted/60 hover:text-red-400 p-1 transition-colors"
                              aria-label={`Remove ${item.product.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-[11px] font-manrope text-brand-muted">
                            {item.product.category} &bull; {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          {/* Quantity Stepper */}
                          <div className="flex items-center border border-white/15 rounded-sm">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.size)}
                              className="px-2 py-1 text-brand-muted hover:text-brand-warm-white transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-manrope text-brand-warm-white min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.size)}
                              className="px-2 py-1 text-brand-muted hover:text-brand-warm-white transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Price */}
                          <span className="font-manrope text-xs font-medium text-brand-gold">
                            {formatPriceINR(item.product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary & Simulated Checkout */}
                <div className="border-t border-white/10 px-6 py-5 bg-brand-charcoal/50 space-y-3">
                  <div className="flex justify-between text-xs font-manrope text-brand-muted">
                    <span>Subtotal</span>
                    <span className="text-brand-warm-white">{formatPriceINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs font-manrope text-brand-muted">
                    <span>White-Glove Shipping</span>
                    <span className="text-brand-warm-white">
                      {shipping === 0 ? (
                        <span className="text-brand-gold uppercase tracking-wider text-[11px]">
                          Complimentary
                        </span>
                      ) : (
                        formatPriceINR(shipping)
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-manrope font-semibold text-brand-warm-white border-t border-white/10 pt-2">
                    <span>Estimated Total</span>
                    <span className="text-brand-gold font-bold">{formatPriceINR(total)}</span>
                  </div>

                  <form onSubmit={handleCheckout} className="pt-2 space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="Recipient Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-brand-surface border border-white/10 px-3 py-2 text-xs text-brand-warm-white placeholder:text-brand-muted/50 focus:outline-none focus:border-brand-gold rounded-none"
                    />
                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="w-full btn-luxury bg-brand-gold text-brand-black py-3 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2"
                    >
                      {isProcessing ? (
                        <span>Securing Flacons...</span>
                      ) : (
                        <>
                          <ShieldCheck className="w-4 h-4" />
                          <span>Proceed to Reservation</span>
                        </>
                      )}
                    </button>
                  </form>

                  <p className="text-[10px] text-center text-brand-muted/70 tracking-wider uppercase pt-1">
                    Demonstration Store &bull; SSL Secured &bull; Authentic Luxury
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
