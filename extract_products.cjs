const fs = require('fs');

let content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

content = content.replace(/&quot;/g, '"')
                 .replace(/&amp;/g, '&')
                 .replace(/&#39;/g, "'")
                 .replace(/&lt;/g, '<')
                 .replace(/&gt;/g, '>');

// Extract ecommerce-product
let pos = 0;
const products = [];
while (true) {
  const idx = content.indexOf('"type":[0,"ecommerce-product"]', pos);
  if (idx === -1) break;
  const start = Math.max(0, idx - 100);
  const snippet = content.slice(start, idx + 1200);
  
  const nameMatch = snippet.match(/"name":\[0,"([^"]+)"\]/);
  const slugMatch = snippet.match(/"slug":\[0,"([^"]+)"\]/);
  const descMatch = snippet.match(/"description":\[0,"([^"]+)"\]/);
  const imgMatch = snippet.match(/"ogImagePath":\[0,"([^"]+)"\]/);

  products.push({
    name: nameMatch ? nameMatch[1] : '',
    slug: slugMatch ? slugMatch[1] : '',
    desc: descMatch ? descMatch[1] : '',
    image: imgMatch ? imgMatch[1] : ''
  });

  pos = idx + 30;
}

console.log(`Found ${products.length} products:`, products);
fs.writeFileSync('c:/Project/Travel-Trade/products_data.json', JSON.stringify(products, null, 2));

// Extract all pages
pos = 0;
const pages = [];
const pageRegex = /"slug":\[0,"([^"]+)"\],"type":\[0,"default"\]/g;
let pMatch;
while ((pMatch = pageRegex.exec(content)) !== null) {
  pages.push(pMatch[1]);
}
console.log('Unique default pages:', Array.from(new Set(pages)));
