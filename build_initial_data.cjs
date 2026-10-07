const fs = require('fs');

const allBlogs = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/frontend/src/data/all_blogs.json', 'utf8'));
const products = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/products_data.json', 'utf8'));

// Format market rates
const marketRates = [
  {
    id: "mr-1",
    name: "Split Cassia",
    price: "INR 245 /- Per Kg",
    lastUpdate: "08th Oct 2023",
    trend: "Stable",
    trendType: "stable"
  },
  {
    id: "mr-2",
    name: "Turmeric Finger",
    price: "INR 156 /- Per Kg",
    lastUpdate: "08th Oct 2023",
    trend: "Upward",
    trendType: "upward"
  },
  {
    id: "mr-3",
    name: "Red Chilli - Teja",
    price: "INR 210 /- Per Kg",
    lastUpdate: "08th Oct 2023",
    trend: "Upward",
    trendType: "upward"
  },
  {
    id: "mr-4",
    name: "Clove",
    price: "INR 900 /- Per Kg",
    lastUpdate: "08th Oct 2023",
    trend: "Stable",
    trendType: "stable"
  }
];

const featuredCommodities = [
  {
    id: "fc-1",
    title: "Turmeric",
    category: "Spices & Herbs",
    image: "https://images.unsplash.com/photo-1606951444141-e5533feb55be?auto=format&fit=crop&w=600&q=80",
    description: "High-curcumin raw whole turmeric fingers sourced directly from certified farms across India."
  },
  {
    id: "fc-2",
    title: "Black Pepper",
    category: "Spices",
    image: "https://images.unsplash.com/photo-1591801058986-9e28e68670f7?auto=format&fit=crop&w=600&q=80",
    description: "Bold 500-550g/l Malabar & Tellicherry grade black pepper with rich aroma and intense pungency."
  },
  {
    id: "fc-3",
    title: "Saffron",
    category: "Premium Spices",
    image: "https://images.unsplash.com/photo-1615885108069-7d5bef9a7e22?auto=format&fit=crop&w=600&q=80",
    description: "Pure Kashmiri Mongra Saffron, tested for crocin levels and certified for high-grade international export."
  },
  {
    id: "fc-4",
    title: "Vermi Compost",
    category: "Organic Farming",
    image: "https://images.unsplash.com/photo-1545333212-ffebc7933c12?auto=format&fit=crop&w=600&q=80",
    description: "100% natural, nutrient-rich earthworm bio-fertilizer for organic horticulture and sustainable farming."
  },
  {
    id: "fc-5",
    title: "Wooden Toy",
    category: "Traditional Crafts",
    image: "https://images.unsplash.com/photo-1560859251-d563a49c5e4a?auto=format&fit=crop&w=600&q=80",
    description: "Authentic Channapatna hand-crafted eco-friendly wooden toys with natural lacquer finish."
  }
];

const initialVideos = [
  {
    id: "vid-1",
    title: "Are You WASTING Money on Overpriced Pumpkin Seeds?",
    youtubeId: "6Y2IeR490no"
  },
  {
    id: "vid-2",
    title: "Stop Paying TOO MUCH for Sunflower Seeds?",
    youtubeId: "AVs45D_EBH0"
  },
  {
    id: "vid-3",
    title: "Quinoa Market Fraud 76% Profit Margin",
    youtubeId: "N7pyXnU56rk"
  }
];

const tsContent = `// All 65 real articles extracted from https://travel-trade.co.in/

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

export const INITIAL_BLOGS: BlogItem[] = ${JSON.stringify(allBlogs, null, 2)};

export const INITIAL_PRODUCTS: ProductItem[] = ${JSON.stringify(products.map((p, idx) => ({
  id: "prod-" + (idx + 1),
  name: p.name,
  slug: p.slug,
  desc: p.desc || "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
  image: p.image || "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743686374695-chia-seeds-4016352_1280.jpg",
  price: "Market Price / On Inquiry",
  category: "Agri Seeds & Commodities"
})), null, 2)};

export const INITIAL_MARKET_RATES: MarketRate[] = ${JSON.stringify(marketRates, null, 2)};
export const FEATURED_COMMODITIES = ${JSON.stringify(featuredCommodities, null, 2)};
export const INITIAL_VIDEOS: VideoItem[] = ${JSON.stringify(initialVideos, null, 2)};

export const SITE_INFO = {
  name: "Travel & Trade",
  founder: "Athish Ravikanth",
  heroBio: "With over a decade in international markets, excel in research, strategy, trade barriers and logistics, I help numerous companies to increase their global footprints.",
  email: "exports@travel-trade.co.in",
  phone: "+91 94492 59553",
  whatsappNumber: "919945969917",
  whatsappDefaultMsg: "Thank you for reaching out. Please leave a message with your query, and I'll get back to you within 12 hours.",
  address: "Bangalore, India",
  linkedin: "https://www.linkedin.com/in/athishravikanth/",
  logo: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,fit=crop/Yan6M3B8nJtzw6MK/logo-fevicon-mP4P7eBJqXiB89gw.png",
  founderPhoto: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1183,fit=crop/Yan6M3B8nJtzw6MK/whatsapp-image-2025-11-29-at-10.52.08-am-zMbJDUCBt4vEcvNw.jpeg"
};
`;

fs.writeFileSync('c:/Project/Travel-Trade/frontend/src/data/initialData.ts', tsContent);
console.log('Successfully re-generated initialData.ts with all 65 articles!');
