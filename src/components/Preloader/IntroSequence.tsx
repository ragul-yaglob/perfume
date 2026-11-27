import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface IntroSequenceProps {
  onComplete: () => void;
}

export const IntroSequence: React.FC<IntroSequenceProps> = ({ onComplete }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const smokeRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    // If reduced motion is requested, complete immediately
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.to(containerRef.current, {
            opacity: 0,
            duration: 0.8,
            ease: 'power2.inOut',
            onComplete,
          });
        },
      });

      // 0.0 - 0.8s: Pure black screen (container stays black)
      tl.set([glowRef.current, smokeRef.current, logoRef.current, taglineRef.current, lineRef.current], {
        opacity: 0,
      });

      // 0.8 - 1.5s: Subtle warm golden light appears
      tl.to(
        glowRef.current,
        {
          opacity: 0.85,
          scale: 1.3,
          duration: 0.9,
          ease: 'power2.out',
        },
        0.8
      );

      // 1.5 - 2.2s: Smoke animation
      tl.to(
        smokeRef.current,
        {
          opacity: 0.6,
          scale: 1.15,
          duration: 0.8,
          ease: 'sine.inOut',
        },
        1.5
      );

      // 2.2 - 3.0s: Reveal the AURELLE brand logo
      tl.fromTo(
        logoRef.current,
        {
          opacity: 0,
          scale: 0.92,
          filter: 'blur(10px)',
          letterSpacing: '0.35em',
        },
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          letterSpacing: '0.25em',
          duration: 0.9,
          ease: 'power3.out',
        },
        2.2
      );

      // Thin gold accent divider
      tl.fromTo(
        lineRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 0.7, duration: 0.6, ease: 'power2.out' },
        2.7
      );

      // 3.0 - 3.8s: Reveal tagline: "EVERY SCENT TELLS A STORY."
      tl.fromTo(
        taglineRef.current,
        {
          opacity: 0,
          y: 12,
          filter: 'blur(5px)',
          letterSpacing: '0.3em',
        },
        {
          opacity: 0.9,
          y: 0,
          filter: 'blur(0px)',
          letterSpacing: '0.22em',
          duration: 0.8,
          ease: 'power2.out',
        },
        3.0
      );

      // 3.8 - 4.5s: Transition smoothly
      tl.to(
        [logoRef.current, taglineRef.current, lineRef.current, glowRef.current, smokeRef.current],
        {
          opacity: 0,
          y: -15,
          scale: 1.05,
          duration: 0.7,
          ease: 'power2.in',
        },
        3.8
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, prefersReducedMotion]);

  const handleSkip = () => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        onComplete,
      });
    } else {
      onComplete();
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-black overflow-hidden select-none"
      aria-label="AURELLE Cinematic Introduction"
      role="dialog"
    >
      {/* Golden Ambient Glow */}
      <div
        ref={glowRef}
        className="absolute w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(214, 180, 119, 0.25) 0%, rgba(166, 106, 39, 0.08) 45%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Subtle Smoke Atmosphere Layer */}
      <div
        ref={smokeRef}
        className="absolute inset-0 pointer-events-none opacity-0 mix-blend-screen"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(214, 180, 119, 0.12) 0%, transparent 65%)',
        }}
      />

      {/* Central Brand Identity */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <div
          ref={logoRef}
          className="text-4xl sm:text-6xl md:text-7xl font-cormorant font-light tracking-[0.25em] text-brand-warm-white uppercase"
        >
          AURELLE
        </div>

        <div
          ref={lineRef}
          className="w-16 h-[1px] bg-brand-gold my-4 origin-center"
        />

        <div
          ref={taglineRef}
          className="text-xs sm:text-sm font-manrope font-light tracking-[0.22em] text-brand-gold uppercase"
        >
          Every Scent Tells a Story.
        </div>
      </div>

      {/* Skip Intro Button */}
      <button
        onClick={handleSkip}
        className="absolute bottom-8 right-8 z-20 text-[11px] font-manrope tracking-[0.2em] text-brand-muted hover:text-brand-gold uppercase transition-colors duration-300 py-2 px-4 border border-white/10 hover:border-brand-gold/40 rounded-full backdrop-blur-sm"
        aria-label="Skip introduction"
      >
        Skip Intro &rarr;
      </button>
    </div>
  );
};
