import React from 'react';
import * as THREE from 'three';

export interface BoutiqueProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  formattedPrice: string;
  color: string;
  liquidColor: string;
  accentColor: string;
  shortDescription: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  pedestalPosition: [number, number, number];
  rotationY: number;
}

export const BOUTIQUE_PRODUCTS: BoutiqueProduct[] = [
  {
    id: 'aurelle-noir',
    name: 'AURELLE NOIR',
    category: 'Woody Oud & Amber',
    price: 4999,
    formattedPrice: '₹4,999',
    color: '#0a0a0a',
    liquidColor: '#3a200a',
    accentColor: '#D6B477',
    shortDescription: 'Bold smoked Cambodian oud, dark Bulgarian rose, and Baltic amber.',
    notes: {
      top: ['Calabrian Bergamot', 'Black Saffron'],
      heart: ['Bulgarian Damask Rose', 'Smoked Cambodian Oud'],
      base: ['Baltic Amber Resin', 'Mysore Sandalwood'],
    },
    pedestalPosition: [-3.8, 0, -2.5],
    rotationY: 0.3,
  },
  {
    id: 'aurelle-amber',
    name: 'AURELLE AMBER',
    category: 'Warm Spicy & Resins',
    price: 4499,
    formattedPrice: '₹4,499',
    color: '#2b1a0a',
    liquidColor: '#d47c16',
    accentColor: '#E8CF9E',
    shortDescription: 'Golden amber, cinnamon bark, and Madagascar vanilla caviar.',
    notes: {
      top: ['Guatemalan Cardamom', 'Mandarin Zest'],
      heart: ['Ceylon Cinnamon Bark', 'Golden Baltic Amber'],
      base: ['Madagascar Vanilla Caviar', 'Atlas Cedar'],
    },
    pedestalPosition: [-1.3, 0, -5.2],
    rotationY: 0,
  },
  {
    id: 'aurelle-bloom',
    name: 'AURELLE BLOOM',
    category: 'Floral Fresh & Petals',
    price: 3999,
    formattedPrice: '₹3,999',
    color: '#1e0f14',
    liquidColor: '#8c293e',
    accentColor: '#EBB6B6',
    shortDescription: 'Dewy Damask rose, white jasmine sambac, and cashmere musk.',
    notes: {
      top: ['Dewy Nashi Pear', 'Italian Bergamot'],
      heart: ['Grasse Damask Rose', 'Jasmine Sambac'],
      base: ['Cashmere Wood', 'White Silk Musk'],
    },
    pedestalPosition: [1.3, 0, -5.2],
    rotationY: 0,
  },
  {
    id: 'aurelle-ocean',
    name: 'AURELLE OCEAN',
    category: 'Fresh Aquatic & Cypress',
    price: 4299,
    formattedPrice: '₹4,299',
    color: '#0a1622',
    liquidColor: '#14465e',
    accentColor: '#7FA8C9',
    shortDescription: 'Crisp sea salt, Mediterranean cypress, and deep ocean ambergris.',
    notes: {
      top: ['Ocean Mist', 'Mineral Sea Salt'],
      heart: ['Mediterranean Coastal Cypress', 'Blue Clary Sage'],
      base: ['Driftwood Accord', 'Grey Ambergris'],
    },
    pedestalPosition: [3.8, 0, -2.5],
    rotationY: -0.3,
  },
];

export interface CarryBoxItem {
  product: BoutiqueProduct;
  quantity: number;
  addedAt: number;
}
