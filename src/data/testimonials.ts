export interface Testimonial {
  id: string;
  author: string;
  role: string;
  location: string;
  fragrancePurchased: string;
  rating: number;
  review: string;
  date: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Elena Rostova',
    role: 'Haute Horlogerie Specialist & Fragrance Collector',
    location: 'Paris, France',
    fragrancePurchased: 'AURELLE NOIR (100ml)',
    rating: 5,
    review: 'Aurelle Noir is nothing short of a revelation. The transition from black saffron and spicy bergamot into smoked Cambodian agarwood is hypnotic and regal. It is my signature for every evening gala.',
    date: 'Autumn 2025'
  },
  {
    id: 't-2',
    author: 'Marcus Vance',
    role: 'Architecture & Creative Director',
    location: 'Mayfair, London',
    fragrancePurchased: 'AURELLE AMBER (100ml)',
    rating: 5,
    review: 'The longevity and subtle projection of Aurelle Amber are extraordinary. People constantly stop me in private clubs to ask what scent I am wearing. Pure understated bespoke luxury.',
    date: 'Winter 2025'
  },
  {
    id: 't-3',
    author: 'Dr. Vivienne Chen',
    role: 'Olfactory Connoisseur & Curator',
    location: 'Ginza, Tokyo',
    fragrancePurchased: 'AURELLE BLOOM (100ml)',
    rating: 5,
    review: 'The balance between Grasse Damask Rose and cashmere silk musk is sublime. It does not overpower; it whispers with exquisite elegance throughout the day. A triumph in modern niche perfumery.',
    date: 'Spring 2026'
  }
];
