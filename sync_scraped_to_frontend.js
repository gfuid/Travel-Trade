import fs from 'fs';

function detectLanguage(text, title, slug) {
  const combined = `${text} ${title} ${slug}`;
  if (/[\u0E00-\u0E7F]/.test(combined)) return 'Thai';
  if (/[\u0600-\u06FF]/.test(combined)) return 'Arabic';
  if (/[\u0400-\u04FF]/.test(combined)) return 'Russian';
  if (/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(combined)) return 'Vietnamese';
  if (/¿|¡|\b(por qué|exportación|productos|aranceles|sanciones|compradores)\b/i.test(combined) || slug.includes('spanish') || slug.includes('por-que') || slug.includes('tarifas')) return 'Spanish';
  if (/\b(pourquoi|exportateurs|douanières|sanctions|menaces|marché)\b/i.test(combined) || slug.includes('french') || slug.includes('pourquoi')) return 'French';
  return 'English';
}

function cleanContent(rawContent) {
  if (!rawContent) return '';
  const rawLines = rawContent.split('\n\n').map(s => s.trim()).filter(Boolean);

  // Deduplicate consecutive identical blocks caused by responsive desktop/mobile DOM
  const deduped = [];
  for (let i = 0; i < rawLines.length; i++) {
    if (i === 0 || rawLines[i] !== rawLines[i - 1]) {
      deduped.push(rawLines[i]);
    }
  }

  // Header navigation keywords to skip at start
  const headerNavTokens = [
    'AboutOur story', 'Our story', 'BlogEnglish Article', 'English Article',
    'Thai Article', 'Vietnamese Article', 'Spanish Article', 'French Article',
    'Russian Article', 'Arabic Article', 'Services', 'Online Course', 'Free Resource', 'Contacts', 'Blog'
  ];

  let startIdx = 0;
  while (startIdx < deduped.length && headerNavTokens.includes(deduped[startIdx])) {
    startIdx++;
  }

  // Footer tokens to cut off at end
  const footerTokens = [
    'exports@travel-trade.co.in', '+91 94492 59553', 'Our story', 'Blog', 'Contact',
    'Privacy Policy', 'Purchase & Return Policy', 'Returns & Refund Policy', 'Terms & Conditions',
    'Bangalore, India', 'Our storyProductShopBlogContactPurchase & Returns',
    'ProductShopBlogContact'
  ];

  let endIdx = deduped.length - 1;
  while (endIdx >= 0 && footerTokens.some(ft => deduped[endIdx] === ft || deduped[endIdx].includes('exports@travel-trade.co.in') || deduped[endIdx].includes('Purchase & Return Policy'))) {
    endIdx--;
  }

  const cleanedBlocks = deduped.slice(startIdx, Math.max(startIdx, endIdx + 1));
  return cleanedBlocks.join('\n\n');
}

export function sync() {
  if (!fs.existsSync('./all_blogs_extracted.json')) {
    console.log('all_blogs_extracted.json not found yet.');
    return;
  }

  const scraped = JSON.parse(fs.readFileSync('./all_blogs_extracted.json', 'utf8'));
  let current = [];
  if (fs.existsSync('./frontend/src/data/all_blogs.json')) {
    current = JSON.parse(fs.readFileSync('./frontend/src/data/all_blogs.json', 'utf8'));
  }

  const currentMap = new Map();
  current.forEach(item => {
    if (item.slug) currentMap.set(item.slug.toLowerCase().trim(), item);
    if (item.name) currentMap.set(item.name.toLowerCase().trim(), item);
  });

  let enrichedCount = 0;
  let newAddedCount = 0;

  for (const item of scraped) {
    if (!item.content || item.content.length < 100) continue;

    const slug = (item.slug || '').toLowerCase().trim();
    const title = (item.title || '').trim();
    const cleaned = cleanContent(item.content);

    // Look for existing blog
    let existing = currentMap.get(slug) || currentMap.get(title.toLowerCase());

    const firstImage = (item.images && item.images.length > 0) ? item.images[0] : '';

    if (existing) {
      existing.content = cleaned;
      if (firstImage && (!existing.img || !existing.img.includes('zyrosite'))) {
        existing.img = firstImage;
      }
      enrichedCount++;
    } else if (title && !['Home', 'Contacts', 'Services', 'Online Course', 'Free Resource', 'Our story', 'Blog'].includes(title)) {
      // New blog discovered from scraping!
      const detectedLang = detectLanguage(cleaned, title, slug);
      const paragraphs = cleaned.split('\n\n');
      const desc = paragraphs.length > 1 ? paragraphs[1].slice(0, 300) : cleaned.slice(0, 200);

      const newBlog = {
        id: `blog_scraped_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
        name: title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        date: new Date().toISOString(),
        img: firstImage || 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
        desc: desc || title,
        content: cleaned,
        author: 'Athish Ravikanth',
        category: 'International Trade',
        readTime: '3 min read',
        language: detectedLang
      };

      current.push(newBlog);
      currentMap.set(newBlog.slug.toLowerCase(), newBlog);
      newAddedCount++;
    }
  }

  fs.writeFileSync('./frontend/src/data/all_blogs.json', JSON.stringify(current, null, 2));
  fs.writeFileSync('./blogs_data.json', JSON.stringify(current, null, 2));
  console.log(`✓ Sync complete: Enriched ${enrichedCount} existing blogs, added ${newAddedCount} new blogs. Total blogs: ${current.length}`);
}

sync();
