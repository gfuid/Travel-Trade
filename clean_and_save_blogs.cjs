const fs = require('fs');

const raw = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/all_blogs_complete.json', 'utf8'));

function decodeHtml(html) {
  if (!html) return '';
  return html
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function detectCategory(title, desc) {
  const text = (title + ' ' + desc).toLowerCase();
  if (text.includes('chilli') || text.includes('rice') || text.includes('turmeric') || text.includes('agri') || text.includes('grain') || text.includes('sesame') || text.includes('makhana') || text.includes('corn')) return 'Agri Commodities';
  if (text.includes('shipping') || text.includes('freight') || text.includes('incoterm') || text.includes('red sea') || text.includes('ocean')) return 'Shipping & Logistics';
  if (text.includes('export') || text.includes('import') || text.includes('buyer') || text.includes('trade consultant') || text.includes('market')) return 'Export Strategy';
  if (text.includes('war') || text.includes('geopolit') || text.includes('trump') || text.includes('tariff') || text.includes('israel') || text.includes('pakistan') || text.includes('iran') || text.includes('brics') || text.includes('sanction')) return 'Global Geopolitics';
  return 'International Trade';
}

function detectLanguage(title) {
  if (/[\u0E00-\u0E7F]/.test(title)) return 'Thai';
  if (/[\u0600-\u06FF]/.test(title)) return 'Arabic';
  if (/[\u0400-\u04FF]/.test(title)) return 'Russian';
  if (/[\u0900-\u097F]/.test(title)) return 'Hindi';
  const lower = title.toLowerCase();
  if (lower.includes('pourquoi') || lower.includes('le secret') || lower.includes('tarifs, sanctions') || lower.includes('french article')) return 'French';
  if (lower.includes('spanish') || lower.includes('por qué')) return 'Spanish';
  if (lower.includes('vietnamese') || lower.includes('tại sao')) return 'Vietnamese';
  return 'English';
}

const cleaned = raw.filter(b => {
  const name = b.name.toLowerCase();
  const slug = b.slug.toLowerCase();
  if (name.includes('refund policy') || name.includes('terms and condition') || slug === 'refund-policy' || slug === 'terms-and-conditions') return false;
  if (slug.includes('flax-seeds') || slug.includes('chia-seeds') || slug.includes('quinoa-seeds') || slug.includes('pumpkin-seeds') || slug.includes('sunflower-seeds') || slug === 'product' || slug === 'products') return false;
  if (slug === 'purchace-returns' || slug === 'contact' || slug === 'makhana-forms' || slug === 'free-resource') return false;
  return true;
}).map((b, idx) => {
  const cleanTitle = decodeHtml(b.name).replace(/\s*\|\s*Travel & Trade$/i, '').trim();
  const cleanDesc = decodeHtml(b.desc);
  const lang = detectLanguage(cleanTitle);
  const category = detectCategory(cleanTitle, cleanDesc);
  const words = cleanDesc.split(/\s+/).length + 350;
  const readTime = Math.max(3, Math.min(12, Math.round(words / 150))) + ' min read';

  return {
    id: 'blog_' + (idx + 1),
    name: cleanTitle,
    slug: b.slug,
    date: b.date || new Date(Date.now() - idx * 86400000 * 3).toISOString(),
    img: b.img || 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/image-2-AR0LN2rweVcn48Gr.jpg',
    desc: cleanDesc || `${cleanTitle}. Insights and strategic advisory from Athish Ravikanth on global trade, supply chains, and agri commodities.`,
    author: b.author || 'Athish Ravikanth',
    category: category,
    readTime: readTime,
    language: lang
  };
});

console.log('Total Processed Clean Blogs:', cleaned.length);
fs.writeFileSync('c:/Project/Travel-Trade/frontend/src/data/all_blogs.json', JSON.stringify(cleaned, null, 2));
fs.writeFileSync('c:/Project/Travel-Trade/blogs_data.json', JSON.stringify(cleaned, null, 2));
console.log('Saved to frontend/src/data/all_blogs.json successfully!');
