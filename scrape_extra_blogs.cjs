const https = require('https');
const fs = require('fs');

const missingUrls = [
  'https://travel-trade.co.in/legal-basics-for-export-success',
  'https://travel-trade.co.in/attract-global-buyers-with-marketing-and-sales',
  'https://travel-trade.co.in/manage-risks-in-export-business',
  'https://travel-trade.co.in/thai-article',
  'https://travel-trade.co.in/simplify-export-documentation',
  'https://travel-trade.co.in/find-global-markets-for-exporting',
  'https://travel-trade.co.in/arabic-article',
  'https://travel-trade.co.in/prepare-products-for-global-trade',
  'https://travel-trade.co.in/scale-your-export-business-globally',
  'https://travel-trade.co.in/master-incoterms-for-export-shipping',
  'https://travel-trade.co.in/secure-payments-in-export-business',
  'https://travel-trade.co.in/international-trade-consultant',
  'https://travel-trade.co.in/our-story',
  'https://travel-trade.co.in/thai-why-your-products-fail-to-impress-global-buyers',
  'https://travel-trade.co.in/french-article'
];

function fetchUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        resolve({ url, status: res.statusCode, html: data });
      });
    }).on('error', (err) => resolve({ url, error: err.message }));
  });
}

async function run() {
  const urls = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/potential_article_urls.json', 'utf8'));
  const currentBlogs = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/blogs_data.json', 'utf8'));
  const currentSlugs = new Set(currentBlogs.map(b => b.slug));

  const toCheck = urls.filter(u => {
    const slug = u.replace('https://travel-trade.co.in/', '').trim();
    if (slug.startsWith('form-')) return false;
    if (['online-store', 'your-online-store', 'contacts', 'privacy-policy', 'services'].includes(slug)) return false;
    return !currentSlugs.has(slug);
  });

  console.log('Checking', toCheck.length, 'URLs...');
  const newBlogs = [];

  for (const url of toCheck) {
    const res = await fetchUrl(url);
    if (!res.html || res.status !== 200) continue;
    
    const titleMatch = res.html.match(/<title>([^<]+)<\/title>/i);
    const descMatch = res.html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
                      res.html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
    const imgMatch = res.html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
    const dateMatch = res.html.match(/"date":\[0,"([^"]+)"\]/);
    
    const title = titleMatch ? titleMatch[1].replace(/ - Travel & Trade.*$/i, '').trim() : '';
    const desc = descMatch ? descMatch[1].trim() : '';
    const img = imgMatch ? imgMatch[1].trim() : '';
    const slug = url.replace('https://travel-trade.co.in/', '').trim();

    if (title && title !== 'Travel & Trade' && !title.toLowerCase().includes('page not found') && !title.toLowerCase().includes('404')) {
      newBlogs.push({
        name: title,
        slug: slug,
        date: dateMatch ? dateMatch[1] : new Date().toISOString(),
        img: img || 'https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/image-2-AR0LN2rweVcn48Gr.jpg',
        desc: desc || title,
        author: 'Athish Ravikanth'
      });
      console.log(`[+] Added: ${title} (${slug})`);
    }
  }

  console.log(`Successfully scraped ${newBlogs.length} additional blogs!`);
  const allCombined = [...currentBlogs, ...newBlogs];
  // Deduplicate by slug
  const uniqueBlogs = [];
  const seen = new Set();
  for (const b of allCombined) {
    if (!seen.has(b.slug) && b.name && b.slug) {
      seen.add(b.slug);
      uniqueBlogs.push(b);
    }
  }

  console.log(`Total Unique Blogs now: ${uniqueBlogs.length}`);
  fs.writeFileSync('c:/Project/Travel-Trade/all_blogs_complete.json', JSON.stringify(uniqueBlogs, null, 2));
}

run();
