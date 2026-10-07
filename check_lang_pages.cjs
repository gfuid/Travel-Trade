const https = require('https');
const fs = require('fs');

const langs = [
  'english-article',
  'thai-article',
  'vietnamese-article',
  'spanish-article',
  'french-article',
  'russian-article',
  'arabic-article'
];

function check(path) {
  return new Promise(resolve => {
    https.get('https://travel-trade.co.in/' + path, res => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        const titleMatch = data.match(/<title>(.*?)<\/title>/i);
        const title = titleMatch ? titleMatch[1] : '';
        
        // Extract all blog cards or article links on this language page
        const blogMatches = [];
        const regex = /"name":\[0,"([^"]+)"\],"slug":\[0,"([^"]+)"\]/g;
        let m;
        while ((m = regex.exec(data)) !== null) {
          blogMatches.push({ name: m[1], slug: m[2] });
        }
        
        console.log(`[${path}] Status: ${res.statusCode} | Title: ${title} | Found blogs: ${blogMatches.length}`);
        resolve({ path, title, blogs: blogMatches, html: data });
      });
    }).on('error', err => resolve({ path, error: err.message }));
  });
}

async function main() {
  const results = {};
  for (const l of langs) {
    results[l] = await check(l);
  }
  fs.writeFileSync('c:/Project/Travel-Trade/lang_pages_result.json', JSON.stringify(results, null, 2));
}

main();
