const fs = require('fs');

const currentContent = fs.readFileSync('c:/Project/Travel-Trade/frontend/src/data/initialData.ts', 'utf8');

const prodMarker = 'export const INITIAL_PRODUCTS: ProductItem[] = [';
const prodIndex = currentContent.indexOf(prodMarker);
if (prodIndex === -1) {
  console.error('Could not find INITIAL_PRODUCTS marker');
  process.exit(1);
}

const restOfFile = currentContent.slice(prodIndex);

const headerAndBlogs = `import allBlogsData from './all_blogs.json';

// All 87 real articles extracted from https://travel-trade.co.in/

export interface BlogItem {
  id: string;
  name: string;
  slug: string;
  date: string;
  readTime: string;
  img: string;
  desc: string;
  content?: string;
  author: string;
  language?: string;
  category?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  desc: string;
  image: string;
  price?: string;
  category?: string;
}

export interface MarketRate {
  id: string;
  name: string;
  price: string;
  lastUpdate: string;
  trend: string;
  trendType: 'upward' | 'downward' | 'stable';
}

export interface VideoItem {
  id: string;
  title: string;
  youtubeId: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  date: string;
}

export const INITIAL_BLOGS: BlogItem[] = (allBlogsData as any[]).map((b, idx) => ({
  id: b.id || ('blog-' + (idx + 1)),
  name: b.name,
  slug: b.slug,
  date: b.date ? b.date.split('T')[0] : '2025-01-01',
  readTime: b.readTime || '5 min read',
  img: b.img,
  desc: b.desc,
  content: b.desc,
  author: b.author || 'Athish Ravikanth',
  language: b.language || 'English',
  category: b.category || 'International Trade'
}));

`;

fs.writeFileSync('c:/Project/Travel-Trade/frontend/src/data/initialData.ts', headerAndBlogs + restOfFile);
console.log('Successfully updated initialData.ts!');
