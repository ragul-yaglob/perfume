export const MEDIA_PATHS = {
  hero: {
    video: '/videos/hero-perfume.mp4',
    poster: '/images/hero-bg.jpg',
  },
  goldenLiquid: {
    video: '/videos/golden-liquid.mp4',
    poster: '/images/story/golden-liquid.jpg',
  },
  perfumeRotation: {
    video: '/videos/perfume-rotation.mp4',
    poster: '/images/products/noir-closeup.jpg',
  },
  fragranceSmoke: {
    video: '/videos/fragrance-smoke.mp4',
    poster: '/images/products/aurelle-noir.jpg',
  },
  ingredientNature: {
    video: '/videos/ingredient-nature.mp4',
    poster: '/images/ingredients/rose.jpg',
  },
  brandStory: {
    video: '/videos/brand-story.mp4',
    poster: '/images/story/craftsmanship.jpg',
  },
};

export function formatPriceINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
