export interface PerfumeProduct {
  id: string;
  name: string;
  tagline: string;
  category: 'Woody Oud' | 'Warm Spicy' | 'Floral Fresh' | 'Fresh Aquatic';
  volume: string;
  price: number;
  currency: string;
  formattedPrice: string;
  description: string;
  shortDescription: string;
  character: string;
  longevity: string;
  sillage: string;
  concentration: string;
  season: string;
  image: string;
  accentColor: string;
  liquidColor: string;
  bottleColor: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  details: {
    origin: string;
    perfumer: string;
    year: string;
    ingredientsNotice: string;
  };
}

export const PRODUCTS: PerfumeProduct[] = [
  {
    id: 'aurelle-noir',
    name: 'AURELLE NOIR',
    tagline: 'The Essence of Midnight & Sacred Wood',
    category: 'Woody Oud',
    volume: '100ml / 3.4 FL. OZ.',
    price: 4999,
    currency: '₹',
    formattedPrice: '₹4,999',
    description: 'A bold and captivating fragrance inspired by depth, warmth, and timeless elegance. Smoked Cambodian agarwood, night-blooming Bulgarian rose, and precious Baltic amber meld into an intoxicating nocturnal aura.',
    shortDescription: 'Bold smoked oud, dark Bulgarian rose, and nocturnal amber.',
    character: 'Mysterious, Regal, Intoxicating',
    longevity: '14+ Hours on Skin',
    sillage: 'Strong & Enveloping',
    concentration: '30% Pure Extrait de Parfum',
    season: 'Autumn / Winter & Evening Soirées',
    image: '/images/products/aurelle-noir.jpg',
    accentColor: '#D6B477',
    liquidColor: '#36220e',
    bottleColor: '#0a0a0a',
    notes: {
      top: ['Calabrian Bergamot', 'Black Saffron', 'Pink Peppercorn'],
      heart: ['Bulgarian Damask Rose', 'Smoked Cambodian Oud', 'Dark Leather Accord'],
      base: ['Baltic Amber Resin', 'Bourbon Vanilla', 'Mysore Sandalwood']
    },
    details: {
      origin: 'Grasse, France & Dubai',
      perfumer: 'Laurent Morvan',
      year: '2025',
      ingredientsNotice: 'Cruelty-free, vegan certified, sustainably wild-harvested oud.'
    }
  },
  {
    id: 'aurelle-amber',
    name: 'AURELLE AMBER',
    tagline: 'Liquid Sunlight & Sacred Resins',
    category: 'Warm Spicy',
    volume: '100ml / 3.4 FL. OZ.',
    price: 4499,
    currency: '₹',
    formattedPrice: '₹4,499',
    description: 'Sun-drenched golden amber woven with royal cardamom, Ceylon cinnamon, and velvety Madagascar vanilla caviar. Radiates golden warmth that lingers on the skin like dusk over Mediterranean stone.',
    shortDescription: 'Golden amber, cinnamon bark, and Madagascar vanilla caviar.',
    character: 'Warm, Seductive, Radiant',
    longevity: '12+ Hours on Skin',
    sillage: 'Moderate to Strong',
    concentration: '28% Pure Extrait de Parfum',
    season: 'All Seasons & Golden Hour Moments',
    image: '/images/products/aurelle-amber.jpg',
    accentColor: '#E8CF9E',
    liquidColor: '#965a18',
    bottleColor: '#2b1a0a',
    notes: {
      top: ['Guatemalan Cardamom', 'Mandarin Zest', 'Grated Nutmeg'],
      heart: ['Ceylon Cinnamon Bark', 'Golden Baltic Amber', 'Somalian Frankincense'],
      base: ['Madagascar Vanilla Caviar', 'Roasted Tonka Bean', 'Atlas Cedar']
    },
    details: {
      origin: 'Grasse, France',
      perfumer: 'Camille Delacroix',
      year: '2025',
      ingredientsNotice: 'Handcrafted with natural amber resin and aged bourbon vanilla.'
    }
  },
  {
    id: 'aurelle-bloom',
    name: 'AURELLE BLOOM',
    tagline: 'Dawn Mist & Velvet Petals',
    category: 'Floral Fresh',
    volume: '100ml / 3.4 FL. OZ.',
    price: 3999,
    currency: '₹',
    formattedPrice: '₹3,999',
    description: 'An ethereal cascade of morning dewdrops, velvety rose petals harvested at first dawn, and luminous white jasmine. A poetic celebration of romance, elegance, and blossoming dawn.',
    shortDescription: 'Dewy Damask rose, white jasmine sambac, and cashmere musk.',
    character: 'Romantic, Luminous, Ethereal',
    longevity: '10+ Hours on Skin',
    sillage: 'Soft to Moderate',
    concentration: '25% Pure Extrait de Parfum',
    season: 'Spring / Summer & Daylight Allure',
    image: '/images/products/aurelle-bloom.jpg',
    accentColor: '#EBB6B6',
    liquidColor: '#7a2d3d',
    bottleColor: '#1e0f14',
    notes: {
      top: ['Dewy Nashi Pear', 'Italian Bergamot', 'Pink Peppercorn'],
      heart: ['Grasse Damask Rose', 'Jasmine Sambac', 'White Peony Petals'],
      base: ['Cashmere Wood', 'White Silk Musk', 'Luminescent Amber']
    },
    details: {
      origin: 'Grasse, France',
      perfumer: 'Élise Fontaine',
      year: '2025',
      ingredientsNotice: 'Over 8,000 hand-picked dawn roses per bottle.'
    }
  },
  {
    id: 'aurelle-ocean',
    name: 'AURELLE OCEAN',
    tagline: 'Mineral Tides & Coastal Cypress',
    category: 'Fresh Aquatic',
    volume: '100ml / 3.4 FL. OZ.',
    price: 4299,
    currency: '₹',
    formattedPrice: '₹4,299',
    description: 'The raw power and crisp serenity of ocean tides meeting mineral cliffs at twilight. Deep aquatic marine notes fused with coastal cypress, sea salt crystals, and noble ambergris.',
    shortDescription: 'Crisp sea salt, Mediterranean cypress, and deep ocean ambergris.',
    character: 'Invigorating, Crisp, Majestic',
    longevity: '11+ Hours on Skin',
    sillage: 'Moderate & Crisp',
    concentration: '26% Pure Extrait de Parfum',
    season: 'Spring / Summer & Sun-drenched Escapes',
    image: '/images/products/aurelle-ocean.jpg',
    accentColor: '#7FA8C9',
    liquidColor: '#173f54',
    bottleColor: '#0a1622',
    notes: {
      top: ['Ocean Mist', 'Mineral Sea Salt', 'Green Mandarin'],
      heart: ['Mediterranean Coastal Cypress', 'Blue Clary Sage', 'Tunisian Neroli'],
      base: ['Driftwood Accord', 'Grey Ambergris', 'Haitian Vetiver']
    },
    details: {
      origin: 'Côte d’Azur, France',
      perfumer: 'Antoine Mercier',
      year: '2025',
      ingredientsNotice: 'Cruelty-free botanical ambergris accord and sustainable cypress.'
    }
  }
];
