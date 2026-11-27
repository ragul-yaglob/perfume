import React, { useState } from 'react';
import { Mail, Sparkles, Check } from 'lucide-react';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section className="relative w-full py-28 md:py-36 bg-gradient-to-b from-brand-black via-brand-charcoal to-brand-black border-t border-brand-border/30 overflow-hidden">
      {/* Background Golden Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full pointer-events-none opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(214, 180, 119, 0.3) 0%, rgba(166, 106, 39, 0.1) 50%, transparent 70%)',
          filter: 'blur(100px)',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.35em] text-brand-gold uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Private Salon Invitations</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl text-brand-warm-white tracking-[0.15em] font-light uppercase">
          DISCOVER YOUR SIGNATURE SCENT.
        </h2>

        <p className="text-xs sm:text-sm md:text-base font-manrope text-brand-muted tracking-wider max-w-lg mx-auto mt-4 leading-relaxed">
          Be the first to explore new fragrances, private reserve extraits, and exclusive seasonal invitations.
        </p>

        {/* Subscription Form */}
        <form onSubmit={handleSubmit} className="mt-8 max-w-md mx-auto flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-brand-surface/80 border border-white/15 px-4 py-3.5 pl-11 text-xs md:text-sm text-brand-warm-white placeholder:text-brand-muted/60 focus:outline-none focus:border-brand-gold transition-colors"
            />
          </div>

          <button
            type="submit"
            className="btn-luxury bg-brand-gold text-brand-black px-7 py-3.5 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center space-x-2 shrink-0"
          >
            {subscribed ? (
              <>
                <Check className="w-4 h-4" />
                <span>Invited</span>
              </>
            ) : (
              <span>Subscribe</span>
            )}
          </button>
        </form>

        {subscribed && (
          <p className="text-xs font-manrope text-brand-gold mt-4 tracking-wider animate-fade-in">
            Thank you. An olfactory invitation has been dispatched to your private salon.
          </p>
        )}

        <p className="text-[10px] font-manrope text-brand-muted/60 tracking-wider uppercase mt-6">
          Complimentary cancellation at any moment. Zero spam. Pure bespoke discretion.
        </p>
      </div>
    </section>
  );
};
