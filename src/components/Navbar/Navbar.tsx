import React, { useState, useEffect, useRef } from 'react';
import { Search, ShoppingBag, User, Menu, X, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
  onEnter3DShop?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onEnter3DShop }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const { totalItems, openCart, openSearch } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Detect active section
      const sections = ['hero', 'virtual-boutique', 'featured', 'storytelling', 'collection', 'threed-experience', 'ingredients', 'brand-story'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Luxury Web Audio Drone Synthesizer (Boutique Salon Ambience)
  const toggleAudio = () => {
    if (isAudioPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.linearRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 1.0
        );
        setTimeout(() => {
          audioCtxRef.current?.suspend();
          setIsAudioPlaying(false);
        }, 1000);
      }
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!audioCtxRef.current) {
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;

          const masterGain = ctx.createGain();
          masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
          masterGain.connect(ctx.destination);
          gainNodeRef.current = masterGain;

          // Warm harmonic frequencies (432Hz fundamental divided down)
          const freqs = [108, 162, 216, 432];
          freqs.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const oscGain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(450, ctx.currentTime);

            oscGain.gain.value = 0.04 / (idx + 1);

            osc.connect(filter);
            filter.connect(oscGain);
            oscGain.connect(masterGain);
            osc.start();
          });
        }

        audioCtxRef.current.resume();
        gainNodeRef.current?.gain.linearRampToValueAtTime(
          0.08,
          audioCtxRef.current.currentTime + 1.5
        );
        setIsAudioPlaying(true);
      } catch (err) {
        console.warn('Audio ambience unavailable in this environment', err);
      }
    }
  };

  const navLinks = [
    { name: 'HOME', href: '#hero', id: 'hero' },
    { name: '3D VIRTUAL SHOP', href: '#virtual-boutique', id: 'virtual-boutique', isSpecial: true },
    { name: 'COLLECTION', href: '#collection', id: 'collection' },
    { name: 'OUR STORY', href: '#storytelling', id: 'storytelling' },
    { name: 'INGREDIENTS', href: '#ingredients', id: 'ingredients' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-brand-black/90 backdrop-blur-md border-b border-brand-border py-4 shadow-2xl'
            : 'bg-gradient-to-b from-brand-black/80 via-brand-black/30 to-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* LEFT: Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="group flex flex-col items-start"
            aria-label="AURELLE Luxury Perfumes Home"
          >
            <span className="font-cormorant text-2xl md:text-3xl font-normal tracking-[0.22em] text-brand-warm-white group-hover:text-brand-gold transition-colors duration-300">
              AURELLE
            </span>
            <span className="text-[9px] font-manrope tracking-[0.3em] text-brand-gold/70 -mt-1 uppercase">
              Haute Parfumerie
            </span>
          </a>

          {/* CENTER: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-9">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              if (link.isSpecial) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="relative text-xs font-manrope tracking-[0.2em] py-1 px-3 rounded-full border border-brand-gold/40 bg-brand-gold/10 text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-all flex items-center space-x-1.5"
                  >
                    <Sparkles className="w-3 h-3 text-brand-gold" />
                    <span>3D SHOP</span>
                  </a>
                );
              }
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative text-xs font-manrope tracking-[0.2em] py-1 transition-colors duration-300 group ${
                    isActive ? 'text-brand-gold font-medium' : 'text-brand-warm-white/80 hover:text-brand-gold'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-[1px] bg-brand-gold transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* RIGHT: Actions (Sound, Search, Account, Cart, Mobile Toggle) */}
          <div className="flex items-center space-x-3.5 md:space-x-5">
            {/* Direct Fullscreen 3D Boutique Button */}
            {onEnter3DShop && (
              <button
                onClick={onEnter3DShop}
                className="hidden sm:flex items-center space-x-1 px-3 py-1.5 rounded-sm border border-brand-gold/60 text-brand-gold text-[10px] font-manrope tracking-wider uppercase hover:bg-brand-gold hover:text-brand-black transition-colors"
                title="Enter 3D Flagship Showroom"
              >
                <span>Enter 3D Maison</span>
              </button>
            )}

            {/* Salon Audio Atmosphere Toggle */}
            <button
              onClick={toggleAudio}
              className={`p-1.5 rounded-full border transition-all duration-300 ${
                isAudioPlaying
                  ? 'border-brand-gold/60 text-brand-gold bg-brand-gold/10 ring-2 ring-brand-gold/20'
                  : 'border-white/10 text-brand-muted/70 hover:text-brand-warm-white'
              }`}
              title={isAudioPlaying ? 'Mute Salon Ambiance' : 'Unmute Salon Ambiance'}
              aria-label="Toggle boutique salon soundscape"
            >
              {isAudioPlaying ? (
                <Volume2 className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[1.5]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 md:w-4 md:h-4 stroke-[1.5]" />
              )}
            </button>

            {/* Search */}
            <button
              onClick={openSearch}
              className="text-brand-warm-white/80 hover:text-brand-gold transition-colors duration-300 p-1"
              aria-label="Search fragrances"
            >
              <Search className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            {/* Account / Concierge */}
            <button
              onClick={() => setAccountModalOpen(true)}
              className="hidden sm:block text-brand-warm-white/80 hover:text-brand-gold transition-colors duration-300 p-1"
              aria-label="Client account and concierge"
            >
              <User className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
            </button>

            {/* Shopping Cart */}
            <button
              onClick={openCart}
              className="relative text-brand-warm-white/80 hover:text-brand-gold transition-colors duration-300 p-1 flex items-center"
              aria-label={`Cart with ${totalItems} items`}
            >
              <ShoppingBag className="w-4 h-4 md:w-5 md:h-5 stroke-[1.5]" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-brand-gold text-brand-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-fade-in">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-brand-warm-white hover:text-brand-gold transition-colors duration-300 p-1"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 stroke-[1.5]" />
              ) : (
                <Menu className="w-6 h-6 stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-brand-black/98 backdrop-blur-xl flex flex-col justify-center items-center px-8 lg:hidden"
          >
            <div className="flex flex-col items-center space-y-7 text-center">
              <span className="font-cormorant text-4xl tracking-[0.25em] text-brand-gold mb-2">
                AURELLE
              </span>
              <p className="text-[10px] font-manrope tracking-[0.3em] text-brand-muted uppercase -mt-4 mb-4">
                Haute Parfumerie
              </p>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`font-cormorant text-2xl tracking-[0.18em] transition-colors ${
                    link.isSpecial ? 'text-brand-gold font-medium' : 'text-brand-warm-white hover:text-brand-gold'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <div className="w-12 h-[1px] bg-brand-gold/30 my-3" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setAccountModalOpen(true);
                }}
                className="text-xs font-manrope tracking-[0.25em] text-brand-gold uppercase py-2"
              >
                Client Services & Concierge
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ACCOUNT / CONCIERGE MODAL */}
      <AnimatePresence>
        {accountModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setAccountModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="luxury-glass max-w-md w-full p-8 rounded-sm relative text-center border border-brand-border"
            >
              <button
                onClick={() => setAccountModalOpen(false)}
                className="absolute top-4 right-4 text-brand-muted hover:text-brand-warm-white"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="font-cormorant text-3xl tracking-[0.18em] text-brand-warm-white mb-2">
                AURELLE CLIENTÈLE
              </div>
              <p className="text-xs font-manrope text-brand-gold tracking-[0.2em] uppercase mb-6">
                Private Concierge & Haute Parfumerie
              </p>
              <p className="text-sm font-manrope text-brand-muted mb-6 leading-relaxed">
                Welcome to the private salon. Registered patrons receive invitation-only private reserve extraits, bespoke flacon engraving, and complimentary white-glove delivery worldwide.
              </p>
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Enter your private salon email"
                  className="w-full bg-brand-surface border border-white/10 px-4 py-3 text-sm text-brand-warm-white focus:outline-none focus:border-brand-gold rounded-none"
                />
                <button
                  onClick={() => setAccountModalOpen(false)}
                  className="w-full bg-brand-gold text-brand-black py-3 text-xs font-manrope font-semibold tracking-[0.25em] uppercase hover:bg-brand-gold-light transition-colors"
                >
                  Enter Client Suite
                </button>
              </div>
              <p className="text-[10px] text-brand-muted/60 mt-4 tracking-wider uppercase">
                Demonstration Luxury Experience — Aurelle Parfums
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
