import React from 'react';
import { ArrowUp, Instagram, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full bg-brand-black border-t border-brand-border/40 text-brand-warm-white pt-20 pb-12 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 md:gap-12 pb-16 border-b border-white/10">
          {/* Col 1 & 2: Brand & Philosophy */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#hero" className="inline-block group">
              <span className="font-cormorant text-3xl md:text-4xl tracking-[0.22em] text-brand-warm-white group-hover:text-brand-gold transition-colors block">
                AURELLE
              </span>
              <span className="text-[9px] font-manrope tracking-[0.3em] text-brand-gold/80 uppercase -mt-1 block">
                Haute Parfumerie &bull; Paris &bull; Grasse
              </span>
            </a>

            <p className="text-xs font-manrope text-brand-muted max-w-sm leading-relaxed">
              Every Scent Tells a Story. We compose rare artisanal extraits with 30% concentration, celebrating sacred Cambodian agarwood, Grasse dawn roses, and ancient Baltic amber.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-brand-muted hover:text-brand-gold hover:border-brand-gold transition-colors"
                aria-label="AURELLE on Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="mailto:concierge@aurelle-parfums.com"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-brand-muted hover:text-brand-gold hover:border-brand-gold transition-colors"
                aria-label="Email AURELLE Concierge"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 3: Collection */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-manrope tracking-[0.25em] text-brand-gold uppercase font-semibold">
              The Collection
            </h4>
            <ul className="space-y-2 text-xs font-manrope text-brand-muted">
              <li>
                <a href="#featured" className="hover:text-brand-warm-white transition-colors">
                  Aurelle Noir (Oud)
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-brand-warm-white transition-colors">
                  Aurelle Amber (Warm Spicy)
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-brand-warm-white transition-colors">
                  Aurelle Bloom (Floral)
                </a>
              </li>
              <li>
                <a href="#collection" className="hover:text-brand-warm-white transition-colors">
                  Aurelle Ocean (Aquatic)
                </a>
              </li>
              <li>
                <a href="#threed-experience" className="hover:text-brand-gold transition-colors">
                  Interactive 3D Flacon
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Maison & Story */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-manrope tracking-[0.25em] text-brand-gold uppercase font-semibold">
              Maison
            </h4>
            <ul className="space-y-2 text-xs font-manrope text-brand-muted">
              <li>
                <a href="#storytelling" className="hover:text-brand-warm-white transition-colors">
                  Our Olfactory Story
                </a>
              </li>
              <li>
                <a href="#ingredients" className="hover:text-brand-warm-white transition-colors">
                  Sacred Ingredients
                </a>
              </li>
              <li>
                <a href="#brand-story" className="hover:text-brand-warm-white transition-colors">
                  Grasse Craftsmanship
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-brand-warm-white transition-colors">
                  Patron Reflections
                </a>
              </li>
            </ul>
          </div>

          {/* Col 5: Client Concierge */}
          <div className="space-y-3">
            <h4 className="text-[11px] font-manrope tracking-[0.25em] text-brand-gold uppercase font-semibold">
              Concierge
            </h4>
            <div className="text-xs font-manrope text-brand-muted space-y-2 leading-relaxed">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <span>18 Place Vendôme, 75001 Paris, France</span>
              </div>
              <p>Email: concierge@aurelle-parfums.com</p>
              <p>Private Salon: Mon — Sat, 10am to 7pm CET</p>
              <p className="text-[10px] text-brand-gold uppercase tracking-wider pt-1">
                Complimentary Worldwide Courier
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-manrope text-brand-muted space-y-4 sm:space-y-0">
          <div>
            &copy; {new Date().getFullYear()} AURELLE Haute Parfumerie. All rights reserved.
          </div>

          <div className="flex items-center space-x-6 text-[10px] tracking-wider uppercase">
            <span className="hover:text-brand-warm-white cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="hover:text-brand-warm-white cursor-pointer transition-colors">
              Terms of Salon
            </span>
            <span className="hover:text-brand-warm-white cursor-pointer transition-colors">
              Demonstration Showcase
            </span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-1.5 text-brand-muted hover:text-brand-gold transition-colors group"
            aria-label="Scroll to top of page"
          >
            <span className="uppercase tracking-[0.2em] text-[10px]">Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};
