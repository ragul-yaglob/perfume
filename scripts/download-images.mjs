import fs from 'fs';
import path from 'path';

const ASSETS = [
  {
    path: 'public/images/products/aurelle-noir.jpg',
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/products/aurelle-amber.jpg',
    url: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/products/aurelle-bloom.jpg',
    url: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/products/aurelle-ocean.jpg',
    url: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/products/noir-closeup.jpg',
    url: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/products/cap-macro.jpg',
    url: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/oud-wood.jpg',
    url: 'https://images.unsplash.com/photo-1546484475-7f7bd55792da?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/vanilla.jpg',
    url: 'https://images.unsplash.com/photo-1509358271058-acd22cc93898?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/rose.jpg',
    url: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/amber.jpg',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/sandalwood.jpg',
    url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/ingredients/bergamot.jpg',
    url: 'https://images.unsplash.com/photo-1533038590840-1cde6e668a91?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/story/craftsmanship.jpg',
    url: 'https://images.unsplash.com/photo-1583209814683-c023dd293cc6?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/story/golden-liquid.jpg',
    url: 'https://images.unsplash.com/photo-1508873696983-2df5703bc20d?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/story/packaging.jpg',
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=85'
  },
  {
    path: 'public/images/hero-bg.jpg',
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1920&q=90'
  },
  {
    path: 'public/images/og-aurelle.jpg',
    url: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&h=630&q=90'
  }
];

async function run() {
  console.log('Downloading cinematic luxury assets...');
  for (const item of ASSETS) {
    const dir = path.dirname(item.path);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    try {
      console.log(`Fetching: ${item.path}...`);
      const response = await fetch(item.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
        }
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      const arrayBuffer = await response.arrayBuffer();
      fs.writeFileSync(item.path, Buffer.from(arrayBuffer));
      console.log(`Saved: ${item.path} (${(arrayBuffer.byteLength / 1024).toFixed(1)} KB)`);
    } catch (err) {
      console.error(`Failed ${item.path}:`, err.message);
    }
  }
  console.log('Finished downloading assets.');
}

run();
