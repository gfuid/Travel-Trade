const https = require('https');
const fs = require('fs');

https.get('https://travel-trade.co.in/free-resource', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    fs.writeFileSync('c:/Project/Travel-Trade/free_resource_dump.html', data);
    const imgMatches = data.match(/https:\/\/assets\.zyrosite\.com\/[^\s"'>]+/gi) || [];
    console.log('Zyro images found:', [...new Set(imgMatches)]);
    
    // Look for image tags and surrounding text
    const blocks = [];
    const re = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
    let m;
    while ((m = re.exec(data)) !== null) {
      blocks.push(m[1]);
    }
    console.log('All img tags src:', [...new Set(blocks)]);
  });
}).on('error', console.error);
