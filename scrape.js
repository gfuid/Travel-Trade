import puppeteer from 'puppeteer';
import fs from 'fs';

// Load all potential blog URLs or use default
let urls = [];
try {
  urls = JSON.parse(fs.readFileSync('./article_urls_to_scrape.json', 'utf8'));
} catch {
  urls = [
    'https://travel-trade.co.in/inquiries-coming-orders-missing-why',
    'https://travel-trade.co.in/no-water-no-biryani-pakistans-rice-dreams-dry-up',
    'https://travel-trade.co.in/costly-year-war-and-climate',
    'https://travel-trade.co.in/gang-of-evils-african-resources-exploitation-and-empowerment',
    'https://travel-trade.co.in/ocean-freight-is-skyrocketing',
    'https://travel-trade.co.in/the-work-life-debate-70-hour-weeks-ambition-or-exploitation',
    'https://travel-trade.co.in/trumps-tariff-war-punishing-the-world-or-america'
  ];
}

console.log(`Loaded ${urls.length} URLs to scrape.`);

async function run() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const results = [];
  let count = 0;

  for (const url of urls) {
    count++;
    console.log(`[${count}/${urls.length}] Processing: ${url}`);
    
    let page;
    try {
      page = await browser.newPage();
      // Set reasonable timeout
      page.setDefaultNavigationTimeout(25000);

      await page.goto(url, { waitUntil: 'networkidle2' });

      const data = await page.evaluate(() => {
        const title = document.querySelector('h1')?.innerText?.trim() || document.title;

        // Saare paragraphs aur body blocks
        const textBlocks = Array.from(document.querySelectorAll('h1, h2, h3, h4, p, li'))
          .map(el => el.innerText.trim())
          .filter(t => t.length > 0);

        const images = Array.from(document.querySelectorAll('img'))
          .map(img => img.src)
          .filter(src => src && !src.includes('logo') && !src.includes('data:image'));

        // Date if present
        const timeEl = document.querySelector('time');
        const dateText = timeEl?.getAttribute('datetime') || timeEl?.innerText || '';

        return {
          title: title.replace(/\s*\|\s*Travel & Trade.*$/i, '').trim(),
          url: window.location.href,
          slug: window.location.pathname.replace(/^\/|\/$/g, ''),
          date: dateText,
          content: textBlocks.join('\n\n'),
          images: [...new Set(images)]
        };
      });

      // Filter out non-article pages if title is generic
      if (data.title && !data.title.toLowerCase().includes('404') && !data.title.toLowerCase().includes('page not found')) {
        results.push(data);
        console.log(`  ✓ Extracted: "${data.title.slice(0, 45)}..." (${data.images.length} images)`);
      }
    } catch (err) {
      console.log(`  ⚠ Skipping ${url}: ${err.message}`);
    } finally {
      if (page) {
        try { await page.close(); } catch {}
      }
    }

    // Save incrementally every 15 items so no progress is lost
    if (results.length > 0 && results.length % 15 === 0) {
      fs.writeFileSync('all_blogs_extracted.json', JSON.stringify(results, null, 2));
      console.log(`  💾 Checkpoint saved: ${results.length} blogs`);
    }
  }

  fs.writeFileSync('all_blogs_extracted.json', JSON.stringify(results, null, 2));
  console.log(`\n🎉 Success! Saved all ${results.length} blogs to all_blogs_extracted.json`);
  await browser.close();
}

run();
