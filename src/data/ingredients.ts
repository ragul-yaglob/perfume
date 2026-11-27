export interface Ingredient {
  id: string;
  name: string;
  latinName: string;
  role: string;
  tier: 'Top Note' | 'Heart Note' | 'Base Note';
  origin: string;
  description: string;
  olfactiveProfile: string;
  image: string;
  accent: string;
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'oud-wood',
    name: 'Cambodian Oud Wood',
    latinName: 'Aquilaria Crassna',
    role: 'Sacred Depth & Mystery',
    tier: 'Base Note',
    origin: 'Trat Province, Cambodia',
    description: 'Revered as "the wood of the gods," this wild-harvested resinous heartwood produces an intoxicating, dark, smoky aroma that endures for days on skin.',
    olfactiveProfile: 'Smoky, balsamic, warm leather, deep resinous woodiness.',
    image: '/images/ingredients/oud-wood.jpg',
    accent: '#D6B477'
  },
  {
    id: 'bourbon-vanilla',
    name: 'Bourbon Vanilla Caviar',
    latinName: 'Vanilla Planifolia',
    role: 'Velvet Warmth & Seduction',
    tier: 'Base Note',
    origin: 'Sava Region, Madagascar',
    description: 'Each orchid blossom is hand-pollinated and cured under the sun for six months to extract dark, syrupy, caviar-rich pods with deep balsamic warmth.',
    olfactiveProfile: 'Rich, boozy, caramelized, creamy and dark sweetness.',
    image: '/images/ingredients/vanilla.jpg',
    accent: '#E8CF9E'
  },
  {
    id: 'damask-rose',
    name: 'Grasse Damask Rose',
    latinName: 'Rosa Damascena',
    role: 'The Soul of Elegance',
    tier: 'Heart Note',
    origin: 'Grasse, Southern France',
    description: 'Harvested exclusively by hand in the twilight hour before sunrise when the essential oil concentration in the petals reaches its absolute peak.',
    olfactiveProfile: 'Opulent, honeyed floral, dewy freshness with spicy undertones.',
    image: '/images/ingredients/rose.jpg',
    accent: '#EBB6B6'
  },
  {
    id: 'baltic-amber',
    name: 'Baltic Golden Amber',
    latinName: 'Succinum Elixir',
    role: 'Radiant Warmth & Memory',
    tier: 'Heart Note',
    origin: 'Baltic Sea Coast',
    description: 'Distilled from prehistoric fossilized pine resins, amber brings a radiant golden warmth that responds to human body temperature, evolving continuously.',
    olfactiveProfile: 'Golden, powdery warmth, sweet benzoin, subtle incandescent glow.',
    image: '/images/ingredients/amber.jpg',
    accent: '#A66A27'
  },
  {
    id: 'mysore-sandalwood',
    name: 'Mysore Sandalwood',
    latinName: 'Santalum Album',
    role: 'Serene Foundation & Creaminess',
    tier: 'Base Note',
    origin: 'Karnataka, Southern India',
    description: 'Aged for over thirty years before steam distillation, yielding an ultra-smooth, creamy wood aroma that fixes ephemeral floral and citrus notes.',
    olfactiveProfile: 'Buttery, milky wood, soothing, meditative warmth.',
    image: '/images/ingredients/sandalwood.jpg',
    accent: '#D6B477'
  },
  {
    id: 'calabrian-bergamot',
    name: 'Calabrian Green Bergamot',
    latinName: 'Citrus Bergamia',
    role: 'Opening Luminescence & Brilliance',
    tier: 'Top Note',
    origin: 'Reggio Calabria, Italy',
    description: 'Cold-pressed from the rind of pristine coastal citrus grown between the Ionian Sea and Aspromonte mountains, delivering crisp sparkling zest.',
    olfactiveProfile: 'Sparkling citrus, earl grey facet, zesty, sun-drenched brightness.',
    image: '/images/ingredients/bergamot.jpg',
    accent: '#E8CF9E'
  }
];
