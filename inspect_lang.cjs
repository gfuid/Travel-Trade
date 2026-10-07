const fs = require('fs');
const res = JSON.parse(fs.readFileSync('c:/Project/Travel-Trade/lang_pages_result.json', 'utf8'));

for (const k of Object.keys(res)) {
  const html = res[k].html;
  // find all anchor hrefs
  const matches = html.match(/href="([^"]+)"/g) || [];
  const hrefs = matches.map(m => m.replace(/href="|"/g, ''));
  const unique = [...new Set(hrefs)].filter(h => h.startsWith('/') && h.length > 1);
  console.log(`Page [${k}] unique links (${unique.length}):`);
  console.log(unique.slice(0, 10));
}
