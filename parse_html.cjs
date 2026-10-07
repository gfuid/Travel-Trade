const fs = require('fs');

const content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

// Find all text inside tags, headings, buttons, images, links
// Let's strip script and style tags first
let clean = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
clean = clean.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '');

// Let's find all headings (h1, h2, h3, h4, h5, h6)
const headings = clean.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/gi) || [];
console.log('=== HEADINGS (' + headings.length + ') ===');
headings.forEach(h => {
  const text = h.replace(/<[^>]+>/g, '').trim();
  if (text) console.log(text);
});

// Let's find all buttons and links
const links = clean.match(/<a[^>]*href=["']([^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi) || [];
console.log('\n=== LINKS (' + links.length + ') ===');
const seenLinks = new Set();
links.forEach(l => {
  const hrefMatch = l.match(/href=["']([^"']*)["']/i);
  const text = l.replace(/<[^>]+>/g, '').trim();
  const href = hrefMatch ? hrefMatch[1] : '';
  const key = `${text} -> ${href}`;
  if (!seenLinks.has(key) && (text || href.includes('http') || href.startsWith('/'))) {
    seenLinks.add(key);
    console.log(key);
  }
});

// Let's extract all image tags with src and alt
const imgTags = clean.match(/<img[^>]+>/gi) || [];
console.log('\n=== IMAGES IN DOM (' + imgTags.length + ') ===');
const seenImgs = new Set();
imgTags.forEach(img => {
  const src = (img.match(/src=["']([^"']*)["']/i) || [])[1] || '';
  const alt = (img.match(/alt=["']([^"']*)["']/i) || [])[1] || '';
  if (src && !seenImgs.has(src)) {
    seenImgs.add(src);
    console.log(`SRC: ${src} | ALT: ${alt}`);
  }
});
