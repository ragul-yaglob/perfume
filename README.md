# AURELLE — Haute Parfumerie & Luxury Fragrances
> **"Every Scent Tells a Story."**

A complete, production-grade, cinematic 3D luxury perfume e-commerce web application created for **AURELLE**, inspired by high-end international fragrance campaigns and featuring a fully interactive **3D Virtual Boutique Showroom Experience ("Walk the 3D Maison")**.

---

## ✦ Table of Contents
1. [Brand Identity & Design Philosophy](#brand-identity--design-philosophy)
2. [Technology Stack](#technology-stack)
3. [Architecture & Folder Structure](#architecture--folder-structure)
4. [The 3D Virtual Boutique Showroom Experience ("Walk the 3D Maison")](#the-3d-virtual-boutique-showroom-experience)
5. [Cinematic Features & Sections](#cinematic-features--sections)
6. [Interactive 3D Flacon Studio (Three.js & R3F)](#interactive-3d-flacon-studio)
7. [GSAP Scroll Storytelling Experience](#gsap-scroll-storytelling-experience)
8. [Shopping System & LocalStorage Cart](#shopping-system--localstorage-cart)
9. [Installation & Local Development](#installation--local-development)
10. [Production Build & Performance](#production-build--performance)
11. [Asset Customization & Media Replacement](#asset-customization--media-replacement)
12. [Deployment to Vercel / Netlify](#deployment-to-vercel--netlify)

---

## 1. Brand Identity & Design Philosophy

- **Brand Name:** AURELLE
- **Industry:** Haute Parfumerie & Bespoke Luxury Fragrance
- **Tagline:** *"Every Scent Tells a Story."*
- **Brand Personality:** Premium, Mysterious, Sophisticated, Minimal, Cinematic, Exclusive.
- **Editorial Color Palette:**
  - **Deep Obsidian Black:** `#080808`
  - **Smoked Charcoal:** `#151515`
  - **Champagne Gold:** `#D6B477`
  - **Incandescent Amber:** `#A66A27`
  - **Warm Velvet White:** `#F5F0E8`
  - **Muted Platinum Grey:** `#99938A`
- **Typography Hierarchy:**
  - **Primary Headlines:** *Cormorant Garamond* (light, expansive editorial letter-spacing)
  - **Secondary Accents:** *Playfair Display*
  - **Navigation & Product Metrics:** *Manrope*
  - **General UI:** *Inter*

---

## 2. Technology Stack

- **Framework:** React 18 & Vite 5 (TypeScript)
- **Styling:** Tailwind CSS with custom editorial extensions, luxury glassmorphism, and film-grain shaders
- **3D Graphics Engine:** Three.js, `@react-three/fiber`, `@react-three/drei`
- **Cinematic Timelines & Scroll:** GSAP 3 (GreenSock), GSAP ScrollTrigger
- **Smooth Inertial Scrolling:** Lenis (`lenis`) synchronized directly to the GSAP Ticker
- **Micro-Interactions & Modals:** Framer Motion
- **Iconography:** Lucide React
- **Celebration Feedback:** Canvas Confetti

---

## 3. Architecture & Folder Structure

```
product1/
├── public/
│   ├── favicon.svg               # Luxury geometric gold monogram seal
│   ├── images/
│   │   ├── hero-bg.jpg           # 1920x1080 cinematic hero visual
│   │   ├── og-aurelle.jpg        # Open Graph card for social sharing
│   │   ├── products/             # Aurelle Noir, Amber, Bloom, Ocean flacon photography
│   │   │   ├── aurelle-noir.jpg
│   │   │   ├── aurelle-amber.jpg
│   │   │   ├── aurelle-bloom.jpg
│   │   │   ├── aurelle-ocean.jpg
│   │   │   ├── noir-closeup.jpg
│   │   │   └── cap-macro.jpg
│   │   ├── ingredients/          # High-resolution botanical photography
│   │   │   ├── oud-wood.jpg
│   │   │   ├── vanilla.jpg
│   │   │   ├── rose.jpg
│   │   │   ├── amber.jpg
│   │   │   ├── sandalwood.jpg
│   │   │   └── bergamot.jpg
│   │   └── story/                # Atelier craftsmanship & packaging visuals
│   │       ├── craftsmanship.jpg
│   │       ├── golden-liquid.jpg
│   │       └── packaging.jpg
├── src/
│   ├── components/
│   │   ├── AmbientSmoke/         # 60fps real-time HTML5 fluid smoke canvas
│   │   ├── CartDrawer/           # LocalStorage persistent sliding cart with reservation simulation
│   │   ├── CustomCursor/         # Inertial trailing champagne gold cursor
│   │   ├── Footer/               # Editorial footer with Place Vendôme concierge details
│   │   ├── Navbar/               # Transparent-to-frosted sticky navigation + 3D Shop trigger
│   │   ├── Preloader/            # 0.0 - 4.5s GSAP cinematic opening sequence
│   │   ├── ProductCard/          # High-touch product cards with hover glow and actions
│   │   ├── ProductModal/         # Full olfactory dossier, volume picker, notes breakdown
│   │   ├── SearchModal/          # Live filter by notes (oud, rose, amber), fragrance name
│   │   └── VideoBackground/      # Graceful fallback video-to-high-res image player
│   ├── context/
│   │   └── CartContext.tsx       # Centralized e-commerce state, drawers & cart persistence
│   ├── data/
│   │   ├── products.ts           # 4 signature extraits with complete fragrance pyramids
│   │   ├── ingredients.ts        # Botanical profiles, terroirs, and harvest details
│   │   └── testimonials.ts       # Connoisseur demonstration reviews
│   ├── hooks/
│   │   ├── useLenis.ts           # Lenis smooth-scroll synchronized to GSAP ticker
│   │   ├── useMediaQuery.ts      # Responsive viewport detection
│   │   └── useReducedMotion.ts   # Accessibility & motion reduction
│   ├── sections/
│   │   ├── HeroSection/          # Fullscreen 100svh cinematic hero with 3D shop CTA
│   │   ├── VirtualBoutiqueSection/ # Complete 3D Walkable Boutique with Carry Box & Billing
│   │   ├── FeaturedProduct/      # 3-column Aurelle Noir spotlight & scent pyramid
│   │   ├── StorytellingSection/  # 5-scene pinned GSAP ScrollTrigger sequence
│   │   ├── CollectionSection/    # Fragrance wardrobe with category filtering
│   │   ├── ThreeDExperience/     # Dedicated interactive 3D studio flacon atelier
│   │   ├── IngredientsSection/   # Provenance & ethical terroir charter
│   │   ├── BrandStory/           # Philosophy & 30% pure extrait pillars
│   │   ├── Testimonials/         # Voices of Elegance patron reflections
│   │   └── Newsletter/           # Private salon invitations
│   ├── styles/
│   │   └── globals.css           # Luxury scrollbar, glassmorphism, gold gradients
│   ├── three/
│   │   ├── VirtualBoutique/      # Complete 3D Walkable Flagship Store
│   │   │   ├── BoutiqueScene.tsx       # 3D Canvas, Lighting & Environment
│   │   │   ├── BoutiqueEnvironment.tsx # Architecture, walls, floor, doors & chandeliers
│   │   │   ├── ProductPedestal.tsx     # Display columns with 3D flacons & beacons
│   │   │   ├── MiniFlacon.tsx          # 3D flacons with crystal & liquid shaders
│   │   │   ├── BillingCounter.tsx      # Curved marble cashier desk ("Billing Sector")
│   │   │   ├── PlayerController.tsx    # First-person WASD/Touch look & movement
│   │   │   ├── VirtualBoutiqueOverlay.tsx # In-store HUD, Carry Box, Bill modal & Exit
│   │   │   └── boutiqueData.ts         # Showroom positions, products & state models
│   │   ├── PerfumeBottle/        # Procedural heavy crystal flacon with liquid shaders
│   │   └── Scene/                # Three.js Canvas, studio lights, orbit controls, contact shadows
│   ├── utils/
│   │   ├── media.ts              # Media asset paths & currency formatting (INR ₹)
│   │   └── performance.ts        # Hardware concurrency & throttling helpers
│   ├── App.tsx                   # Master application layout
│   └── main.tsx                  # React DOM root
├── index.html                    # SEO metadata, Open Graph tags, font preconnects
├── package.json                  # Dependencies & build scripts
├── README.md                     # Comprehensive documentation & deployment guide
├── tailwind.config.js            # Design system tokens
├── tsconfig.json                 # Strict TypeScript configuration
└── vite.config.ts                # Bundler with vendor chunk splitting
```

---

## 4. The 3D Virtual Boutique Showroom Experience

Inspired by high-end European perfume boutiques and virtual showrooms, patrons can manually enter and walk through **AURELLE Flagship Atelier (18 Place Vendôme, Paris)** in real-time 3D.

### Navigation & Movement
- **Desktop Walk Controls:**
  - **W / Arrow Up:** Walk forward
  - **S / Arrow Down:** Walk backward
  - **A / Arrow Left:** Strafe left
  - **D / Arrow Right:** Strafe right
  - **Mouse Drag:** Look around in 360-degree first-person perspective
- **Mobile Touch Controls:**
  - On-screen touch D-pad joystick for smooth walking
  - Touch-swipe gesture for camera look
- **Fast-Travel Station Bar:**
  - Instant camera gliding to: `Entrance`, `Aurelle Noir`, `Aurelle Amber`, `Aurelle Bloom`, `Aurelle Ocean`, `Billing Sector`, `Exit Doors`.

### The End-to-End Physical Shopping Journey
1. **Step Inside Boutique:**
   - Double French glass doors part, placing the patron inside the Parisian showroom with black marble flooring, mirrored alcoves, and gold chandeliers.
2. **Inspect & Put into Carry Box:**
   - Walk up to any of the 4 marble display pedestals.
   - The interaction beacon lights up (`[INSPECT & PICK]`).
   - Click to inspect the 3D flacon in close-up, read the fragrance pyramid, and click **"Put into Carry Box"**.
   - The flacon is placed into the patron's **Carry Box** (floating luxury shopping basket in the HUD).
3. **Walk to Billing Sector ("Cashier Counter"):**
   - Head over to the curved black marble and champagne gold billing desk.
   - The interaction beacon activates: `[PLACE FLACONS ON COUNTER & GENERATE BILL]`.
4. **Generate Official Invoice & Receive Packaged Flacons:**
   - Click the billing counter to place flacons on the desk.
   - Enter your patron name to generate an itemized invoice docket (#AUR-INV-84920) with GST and total.
   - The flacons are packaged into signature embossed black velvet gift boxes with ribbon handles.
   - Celebratory gold confetti fills the salon!
5. **Step Outside the Boutique:**
   - Walk to the grand glass exit doors.
   - Click **"Step Outside"** to exit the showroom, with options to continue browsing the online campaign or re-enter the 3D salon.

---

## 5. Cinematic Features & Sections

### 1. Website Opening Sequence (`IntroSequence.tsx`)
- **0.0 - 0.8s:** Pure obsidian black screen.
- **0.8 - 1.5s:** Warm golden radial glow emerges from the center.
- **1.5 - 2.2s:** Billowing atmospheric smoke layer.
- **2.2 - 3.0s:** AURELLE brand monogram and name reveal with blur-to-focus transition.
- **3.0 - 3.8s:** Tagline reveal: *"EVERY SCENT TELLS A STORY."*
- **3.8 - 4.5s:** Smooth dissolve into the hero section.

### 2. Full-Screen Cinematic Hero (`HeroSection.tsx`)
- `100svh` immersive viewport height.
- Dramatic golden illumination, dark vignette, and real-time interactive smoke particles (`AmbientSmokeCanvas.tsx`) at 60 FPS.
- Direct CTA: **"Enter 3D Virtual Shop"**, **"Explore Collection"**, **"Our Story"**.

### 3. Featured Perfume Spotlight (`FeaturedProduct.tsx`)
- Spotlights **AURELLE NOIR** (Woody Oud & Amber Extrait).
- 3-column asymmetric editorial layout detailing narrative, flacon photography, and Top/Heart/Base olfactory pyramid.

### 4. 5-Scene Scroll Storytelling Experience (`StorytellingSection.tsx`)
- Utilizes **GSAP ScrollTrigger** to pin the screen for a controlled narrative:
  - **Scene 1:** *The First Impression* — Calabrian green bergamot & solar zest.
  - **Scene 2:** *The Heart of Elegance* — Twilight Grasse Damask rose petals.
  - **Scene 3:** *The Warmth That Remains* — Molten Baltic amber & bourbon vanilla.
  - **Scene 4:** *A Depth Beyond Words* — Smoked wild Cambodian agarwood.
  - **Scene 5:** *Your Signature. Your Story.* — The crystal flacon culmination.
- Displays a real-time progress HUD (`Chapter 01 — 05`) with synchronized progress bar and vertical chapter navigation dots.

### 5. Perfume Collection Grid (`CollectionSection.tsx`)
- Four signature extraits:
  - **AURELLE NOIR** — ₹4,999 (Woody Oud)
  - **AURELLE AMBER** — ₹4,499 (Warm Spicy)
  - **AURELLE BLOOM** — ₹3,999 (Floral Fresh)
  - **AURELLE OCEAN** — ₹4,299 (Fresh Aquatic)

---

## 6. Interactive 3D Flacon Studio

Located in `#threed-experience` (`src/sections/ThreeDExperience/`):

- **Physically Based Materials:**
  - Optical glass body with index of refraction $ior = 1.54$, transmission `0.98`, and specular clearcoat.
  - Internal liquid cavity with custom tint and absorption color reacting dynamically to selected perfume.
  - Champagne gold metallic neck, atomizer pump, and micro-ribbed cap.
  - Frosted internal dip tube.
  - Dynamic high-resolution canvas gold-foil plaque.
- **Real-Time Interactive Controls:**
  - **Mouse / Touch Drag Orbit:** Smooth damping and constrained polar angles.
  - **Auto-Rotation Toggle:** Smooth play/pause rotation.
  - **Fragrance Swatch Picker:** Switch liquid between Noir, Amber, Bloom, and Ocean.
  - **Studio Lighting Presets:** *Noir*, *Golden*, *Studio*.

---

## 7. Shopping System & LocalStorage Cart

- **Cart Drawer (`CartDrawer.tsx`):**
  - Persistent state in browser `localStorage`.
  - Item counter badge in navbar.
  - Real-time quantity adjustment (`[-] 1 [+]`), item deletion, subtotal calculation.
  - Complimentary white-glove shipping threshold indicator.
  - Synchronized with products picked in the 3D Virtual Boutique.
- **Product Dossier Modal (`ProductModal.tsx`):**
  - High-res image gallery with thumbnail switcher.
  - 100ml / 50ml flacon size selector with proportional pricing.
- **Instant Search Modal (`SearchModal.tsx`):**
  - Fast search across fragrance names, categories, and fragrance notes.

---

## 8. Installation & Local Development

### Prerequisites
- **Node.js:** v18.0.0 or higher (v20+ recommended)
- **npm:** v9.0.0 or higher

### Step-by-Step Setup

```bash
# 1. Clone or navigate to the project directory
cd e:/yaglob/product1

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

The application will run on `http://localhost:3000` (or `http://localhost:5173`).

---

## 9. Production Build & Performance

To compile an optimized, minified production distribution:

```bash
npm run build
```

This compiles `dist/` with vendor chunk splitting:
- `three-vendor.js`: Three.js, React Three Fiber, Drei
- `gsap-vendor.js`: GSAP, ScrollTrigger, Lenis
- `ui-vendor.js`: Framer Motion, Lucide icons, Confetti
- `index.js`: Core application bundle

To preview the production build locally:

```bash
npm run preview
```

---

## 10. Deployment to Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket.
2. In the Vercel dashboard, click **"Add New Project"** and select the repository.
3. Configure the build settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **"Deploy"**.

---

## ✦ Credits & License

- **Brand:** AURELLE Haute Parfumerie
- **Art Direction & Engineering:** Senior Creative Director & 3D Web Architect
- **License:** Proprietary Luxury Showcase (Demonstration Content)
