import allBlogsData from './all_blogs.json';

// All 87 real articles extracted from https://travel-trade.co.in/

export interface BlogItem {
  id: string;
  name: string;
  slug: string;
  url?: string;
  route?: string;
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
  url: b.url || `https://travel-trade.co.in/${b.slug}`,
  route: b.route || `/blog/${b.slug}`,
  date: b.date ? b.date.split('T')[0] : '2025-01-01',
  readTime: b.readTime || '5 min read',
  img: b.img,
  desc: b.desc,
  content: b.content || b.desc,
  author: b.author || 'Athish Ravikanth',
  language: b.language || 'English',
  category: b.category || 'International Trade'
}));

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    "id": "prod-1",
    "name": "Chia Seeds - 500 GM",
    "slug": "form-manage-risks-in-export-business",
    "desc": "Chia seeds in India are primarily cultivated in states like Rajasthan, Gujarat, Maharashtra, Karnataka, and Tamil Nadu. These regions offer favorable climatic conditions, including warm weather and well-drained soil, which are ideal for chia cultivation.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743686374695-chia-seeds-4016352_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-2",
    "name": "FLAX SEEDS - 250 GM",
    "slug": "flax-seeds",
    "desc": "Explore the aftermath of Cyclone Michaung in the chilli market, exposing attempts at price manipulation. Discover key insights, market dynamics, and valuable advice for informed purchasing decisions. Connect for assistance!",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743690179335-linseed-1270577_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-3",
    "name": "Quinoa Seeds - 250 GM",
    "slug": "simplify-export-documentation",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013883553-image12.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-4",
    "name": "FLAX SEEDS - 1 KG",
    "slug": "flax-seeds2",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743690114994-linseed-1270577_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-5",
    "name": "Pumpkin Seeds - 500 GM",
    "slug": "prepare-products-for-global-trade",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013326221-image11.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-6",
    "name": "Sunflower Seeds - 500 GM",
    "slug": "free-beginner-export-course-intro",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013510609-image13.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-7",
    "name": "Quinoa Seeds - 500 GM",
    "slug": "quinoa-seeds-500-gm",
    "desc": "Discover the story of betrayal and opportunity between Russia, Ecuador, and India. Learn how Ecuador's betrayal led to India stepping in as Russia's new banana supplier.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013827342-image12.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-8",
    "name": "Pumpkin Seeds - 1 KG",
    "slug": "sunflower-seeds",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013089699-image11.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-9",
    "name": "Chia Seeds - 250 GM",
    "slug": "protein-milkshake",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743686374695-chia-seeds-4016352_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-10",
    "name": "Sunflower Seeds - 250 GM",
    "slug": "sunflower-seeds-250-gm",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013439263-image13.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-11",
    "name": "Chia Seeds - 1 KG",
    "slug": "chia-seeds1",
    "desc": "Chia seeds in India are primarily cultivated in states like Rajasthan, Gujarat, Maharashtra, Karnataka, and Tamil Nadu. These regions offer favorable climatic conditions, including warm weather and well-drained soil, which are ideal for chia cultivation.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743686593527-chia-seeds-4016352_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-12",
    "name": "Pumpkin Seeds - 250 GM",
    "slug": "pumpkin-seeds-250-gm",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013361266-image11.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-13",
    "name": "FLAX SEEDS - 500 GM",
    "slug": "flax-seeds1",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1743690149541-linseed-1270577_1280.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-14",
    "name": "Sunflower Seeds - 1 KG",
    "slug": "sunflower-seeds-1-kg",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013560502-image13.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  },
  {
    "id": "prod-15",
    "name": "Quinoa Seeds - 1 KG",
    "slug": "quinoa-seeds-1-kg",
    "desc": "Top export grade agricultural commodity packaged under strict hygienic quality standards.",
    "image": "https://cdn.zyrosite.com/cdn-ecommerce/store_01H9ZX1TW60JG7RM3SKVYPXYWE%2Fassets%2F1746013746324-image12.jpg",
    "price": "Market Price / On Inquiry",
    "category": "Agri Seeds & Commodities"
  }
];

export const INITIAL_MARKET_RATES: MarketRate[] = [
  {
    "id": "mr-1",
    "name": "Split Cassia",
    "price": "INR 245 /- Per Kg",
    "lastUpdate": "08th Oct 2023",
    "trend": "Stable",
    "trendType": "stable"
  },
  {
    "id": "mr-2",
    "name": "Turmeric Finger",
    "price": "INR 156 /- Per Kg",
    "lastUpdate": "08th Oct 2023",
    "trend": "Upward",
    "trendType": "upward"
  },
  {
    "id": "mr-3",
    "name": "Red Chilli - Teja",
    "price": "INR 210 /- Per Kg",
    "lastUpdate": "08th Oct 2023",
    "trend": "Upward",
    "trendType": "upward"
  },
  {
    "id": "mr-4",
    "name": "Clove",
    "price": "INR 900 /- Per Kg",
    "lastUpdate": "08th Oct 2023",
    "trend": "Stable",
    "trendType": "stable"
  }
];
export const FEATURED_COMMODITIES = [
  {
    "id": "fc-1",
    "title": "Turmeric",
    "category": "Spices & Herbs",
    "image": "https://images.unsplash.com/photo-1606951444141-e5533feb55be?auto=format&fit=crop&w=600&q=80",
    "description": "High-curcumin raw whole turmeric fingers sourced directly from certified farms across India."
  },
  {
    "id": "fc-2",
    "title": "Black Pepper",
    "category": "Spices",
    "image": "https://images.unsplash.com/photo-1591801058986-9e28e68670f7?auto=format&fit=crop&w=600&q=80",
    "description": "Bold 500-550g/l Malabar & Tellicherry grade black pepper with rich aroma and intense pungency."
  },
  {
    "id": "fc-3",
    "title": "Saffron",
    "category": "Premium Spices",
    "image": "https://images.unsplash.com/photo-1615885108069-7d5bef9a7e22?auto=format&fit=crop&w=600&q=80",
    "description": "Pure Kashmiri Mongra Saffron, tested for crocin levels and certified for high-grade international export."
  },
  {
    "id": "fc-4",
    "title": "Vermi Compost",
    "category": "Organic Farming",
    "image": "https://images.unsplash.com/photo-1545333212-ffebc7933c12?auto=format&fit=crop&w=600&q=80",
    "description": "100% natural, nutrient-rich earthworm bio-fertilizer for organic horticulture and sustainable farming."
  },
  {
    "id": "fc-5",
    "title": "Wooden Toy",
    "category": "Traditional Crafts",
    "image": "https://images.unsplash.com/photo-1560859251-d563a49c5e4a?auto=format&fit=crop&w=600&q=80",
    "description": "Authentic Channapatna hand-crafted eco-friendly wooden toys with natural lacquer finish."
  }
];
export const INITIAL_VIDEOS: VideoItem[] = [
  {
    "id": "vid-1",
    "title": "Are You WASTING Money on Overpriced Pumpkin Seeds?",
    "youtubeId": "6Y2IeR490no"
  },
  {
    "id": "vid-2",
    "title": "Stop Paying TOO MUCH for Sunflower Seeds?",
    "youtubeId": "AVs45D_EBH0"
  },
  {
    "id": "vid-3",
    "title": "Quinoa Market Fraud 76% Profit Margin",
    "youtubeId": "N7pyXnU56rk"
  }
];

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
