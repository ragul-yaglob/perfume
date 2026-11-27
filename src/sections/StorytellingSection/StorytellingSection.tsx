import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, ArrowDown } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface StoryScene {
  id: number;
  chapterNumber: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  accent: string;
  noteBadge: string;
}

const SCENES: StoryScene[] = [
  {
    id: 1,
    chapterNumber: '01',
    title: 'THE FIRST IMPRESSION.',
    subtitle: 'Calabrian Green Bergamot & Solar Zest',
    description:
      'The opening luminescence that greets the world. Crisp, cold-pressed bergamot and sparkling pink peppercorn awaken the skin with radiant vitality.',
    image: '/images/ingredients/bergamot.jpg',
    accent: '#D6B477',
    noteBadge: 'SCENE 01 • TOP NOTE',
  },
  {
    id: 2,
    chapterNumber: '02',
    title: 'THE HEART OF ELEGANCE.',
    subtitle: 'Grasse Damask Rose & Nocturnal Jasmine',
    description:
      'Velvety petals harvested exclusively at first dawn in Southern France. An opulent, honeyed floral soul that beats with timeless grace and seduction.',
    image: '/images/ingredients/rose.jpg',
    accent: '#EBB6B6',
    noteBadge: 'SCENE 02 • HEART NOTE',
  },
  {
    id: 3,
    chapterNumber: '03',
    title: 'THE WARMTH THAT REMAINS.',
    subtitle: 'Golden Baltic Amber & Bourbon Vanilla',
    description:
      'Liquid amber resin molten in slow motion. It responds to body heat, creating an intoxicating second-skin warmth that deepens with every passing hour.',
    image: '/images/story/golden-liquid.jpg',
    accent: '#A66A27',
    noteBadge: 'SCENE 03 • AMBER ESSENCE',
  },
  {
    id: 4,
    chapterNumber: '04',
    title: 'A DEPTH BEYOND WORDS.',
    subtitle: 'Wild Cambodian Agarwood & Mysore Sandalwood',
    description:
      'Aged heartwood and sacred resins whispering of ancient forests. Smoked, complex, and unyielding — the foundation of regal haute perfumerie.',
    image: '/images/ingredients/oud-wood.jpg',
    accent: '#D6B477',
    noteBadge: 'SCENE 04 • BASE NOTE',
  },
  {
    id: 5,
    chapterNumber: '05',
    title: 'YOUR SIGNATURE. YOUR STORY.',
    subtitle: 'The Quintessence of AURELLE',
    description:
      'Every spray is an identity, an immortal memory etched in fragrance. A harmonious symphony bottled in hand-faceted crystal and champagne gold.',
    image: '/images/products/noir-closeup.jpg',
    accent: '#E8CF9E',
    noteBadge: 'SCENE 05 • THE FLACON',
  },
];

export const StorytellingSection: React.FC = () => {
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const scenesRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);

  useEffect(() => {
    const pinEl = pinContainerRef.current;
    if (!pinEl) return;

    const ctx = gsap.context(() => {
      const totalScenes = SCENES.length;

      // Master ScrollTrigger timeline pinned for cinematic narrative
      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: pinEl,
          start: 'top top',
          end: `+=${totalScenes * 110}%`,
          pin: true,
          scrub: 1.2,
          anticipatePin: 1,
          onUpdate: (self) => {
            const index = Math.min(
              totalScenes - 1,
              Math.floor(self.progress * totalScenes)
            );
            setActiveSceneIndex(index);
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${self.progress * 100}%`;
            }
          },
        },
      });

      // Synchronized crossfades & camera zoom transitions between scenes
      scenesRef.current.forEach((sceneEl, i) => {
        if (!sceneEl) return;

        const img = sceneEl.querySelector('.scene-bg-img');
        const badge = sceneEl.querySelector('.scene-badge');
        const title = sceneEl.querySelector('.scene-title');
        const subtitle = sceneEl.querySelector('.scene-subtitle');
        const desc = sceneEl.querySelector('.scene-desc');

        if (i > 0) {
          // Fade in current scene over the previous one with subtle zoom
          masterTl.fromTo(
            sceneEl,
            { opacity: 0, scale: 1.05, filter: 'blur(8px)' },
            {
              opacity: 1,
              scale: 1,
              filter: 'blur(0px)',
              duration: 1.0,
              ease: 'power2.inOut',
            },
            i * 1.0 - 0.35
          );
        }

        // Parallax slow drift for background image
        if (img) {
          masterTl.fromTo(
            img,
            { scale: 1.15, y: -20 },
            { scale: 1.02, y: 15, duration: 1.0, ease: 'none' },
            i * 1.0 - 0.2
          );
        }

        // Staggered text reveal
        if (badge && title && subtitle && desc) {
          masterTl.fromTo(
            [badge, title, subtitle, desc],
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power2.out' },
            i * 1.0 - 0.1
          );
        }
      });
    }, pinContainerRef);

    return () => ctx.revert();
  }, []);

  const jumpToScene = (index: number) => {
    const pinEl = pinContainerRef.current;
    if (!pinEl) return;
    const trigger = ScrollTrigger.getById('storytelling-pin');
    const scrollPos = pinEl.offsetTop + (index / SCENES.length) * (pinEl.offsetHeight * (SCENES.length - 1));
    window.scrollTo({ top: scrollPos, behavior: 'smooth' });
  };

  return (
    <section
      id="storytelling"
      ref={pinContainerRef}
      className="relative w-full h-[100svh] min-h-[600px] bg-brand-black overflow-hidden select-none"
    >
      {/* 5 Layered Visual Scene Stacks */}
      {SCENES.map((scene, idx) => (
        <div
          key={scene.id}
          ref={(el) => (scenesRef.current[idx] = el)}
          className={`absolute inset-0 w-full h-full flex items-center ${
            idx === 0 ? 'opacity-100 z-10' : 'opacity-0 z-20'
          }`}
          style={{ willChange: 'opacity, transform' }}
        >
          {/* Background Photography with Parallax Zoom */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={scene.image}
              alt={scene.title}
              className="scene-bg-img absolute inset-0 w-full h-full object-cover object-center scale-110"
            />
          </div>

          {/* Luxury Editorial Multi-Tier Gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/75 to-transparent md:w-3/4" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/70" />

          {/* Golden Warm Atmospheric Light Bloom */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen"
            style={{
              background: `radial-gradient(circle at 65% 50%, ${scene.accent}45 0%, transparent 60%)`,
            }}
          />

          {/* Scene Editorial Typography & Narrative */}
          <div className="relative z-30 w-full max-w-7xl mx-auto px-6 md:px-16 flex flex-col justify-center">
            <div className="max-w-xl space-y-4 md:space-y-5">
              {/* Note Badge */}
              <div
                className="scene-badge inline-flex items-center space-x-2 text-[10px] md:text-xs font-manrope tracking-[0.3em] uppercase py-1.5 px-3.5 rounded-full border backdrop-blur-md"
                style={{
                  color: scene.accent,
                  borderColor: `${scene.accent}45`,
                  backgroundColor: 'rgba(12,12,12,0.7)',
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{scene.noteBadge}</span>
              </div>

              {/* Main Cinematic Title */}
              <h2 className="scene-title font-cormorant text-4xl sm:text-6xl md:text-7xl font-light text-brand-warm-white tracking-[0.14em] leading-[1.05] uppercase">
                {scene.title}
              </h2>

              {/* Subtitle */}
              <p
                className="scene-subtitle text-xs sm:text-sm font-manrope font-medium tracking-[0.22em] uppercase"
                style={{ color: scene.accent }}
              >
                {scene.subtitle}
              </p>

              {/* Narrative Story Description */}
              <p className="scene-desc text-xs sm:text-sm md:text-base font-manrope text-brand-warm-white/80 leading-relaxed font-light">
                {scene.description}
              </p>
            </div>
          </div>
        </div>
      ))}

      {/* Floating Gold Sparkle Particles (Simulated Ambience) */}
      <div className="absolute inset-0 pointer-events-none z-25 overflow-hidden">
        <div
          className="w-full h-full opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 35%, rgba(214,180,119,0.4) 1px, transparent 2px), radial-gradient(circle at 75% 65%, rgba(214,180,119,0.3) 1.5px, transparent 3px)',
            backgroundSize: '120px 120px',
          }}
        />
      </div>

      {/* Chapter Indicator & Progress Bar (Bottom Left) */}
      <div className="absolute bottom-8 md:bottom-12 left-6 md:left-16 z-30 flex items-center space-x-6">
        <div className="text-xs font-manrope tracking-[0.25em] text-brand-gold uppercase font-medium">
          Chapter {SCENES[activeSceneIndex].chapterNumber} &mdash; 05
        </div>

        {/* Dynamic Progress Bar */}
        <div className="w-28 sm:w-44 h-[2px] bg-white/20 relative overflow-hidden rounded-full">
          <div
            ref={progressBarRef}
            className="absolute top-0 left-0 h-full bg-brand-gold transition-all duration-150"
            style={{ width: `${((activeSceneIndex + 1) / SCENES.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Vertical Chapter Rail Navigation (Right Side) */}
      <div className="hidden lg:flex flex-col items-center space-y-4 absolute right-12 top-1/2 -translate-y-1/2 z-30">
        {SCENES.map((s, i) => (
          <button
            key={s.id}
            onClick={() => jumpToScene(i)}
            className="group flex items-center space-x-3 py-1 cursor-pointer focus:outline-none"
            aria-label={`Jump to ${s.title}`}
          >
            <span
              className={`text-[10px] font-manrope tracking-widest uppercase transition-colors ${
                activeSceneIndex === i ? 'text-brand-gold font-semibold' : 'text-brand-muted/40 group-hover:text-brand-muted'
              }`}
            >
              {s.chapterNumber}
            </span>
            <span
              className={`w-1.5 transition-all duration-300 rounded-full ${
                activeSceneIndex === i
                  ? 'h-6 bg-brand-gold ring-2 ring-brand-gold/30'
                  : 'h-1.5 bg-white/20 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
      </div>

      {/* Down Scroll Prompt */}
      <div className="hidden sm:flex absolute bottom-8 md:bottom-12 right-12 z-30 items-center space-x-2 text-[10px] font-manrope tracking-[0.25em] text-brand-muted/60 uppercase">
        <span>Continue Scrolling</span>
        <ArrowDown className="w-3.5 h-3.5 text-brand-gold/70 animate-bounce" />
      </div>
    </section>
  );
};
