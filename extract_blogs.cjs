const fs = require('fs');

let content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

content = content.replace(/&quot;/g, '"')
                 .replace(/&amp;/g, '&')
                 .replace(/&#39;/g, "'")
                 .replace(/&lt;/g, '<')
                 .replace(/&gt;/g, '>');

let pos = 0;
const blogs = [];
while (true) {
  const idx = content.indexOf('"type":[0,"blog"]', pos);
  if (idx === -1) break;
  const snippet = content.slice(idx, idx + 1200);
  
  const nameMatch = snippet.match(/"name":\[0,"([^"]+)"\]/);
  const slugMatch = snippet.match(/"slug":\[0,"([^"]+)"\]/);
  const dateMatch = snippet.match(/"date":\[0,"([^"]+)"\]/);
  const imgMatch = snippet.match(/"coverImagePath":\[0,"([^"]+)"\]/);
  const descMatch = snippet.match(/"description":\[0,"([^"]+)"\]/);
  const authorMatch = snippet.match(/"authorName":\[0,"([^"]+)"\]/);

  blogs.push({
    name: nameMatch ? nameMatch[1] : 'Unknown',
    slug: slugMatch ? slugMatch[1] : '',
    date: dateMatch ? dateMatch[1] : '',
    img: imgMatch ? `https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/${imgMatch[1]}` : '',
    desc: descMatch ? descMatch[1] : '',
    author: authorMatch ? authorMatch[1] : 'Athish Ravikanth'
  });

  pos = idx + 20;
}

console.log(`Found ${blogs.length} blog posts:`);
fs.writeFileSync('c:/Project/Travel-Trade/blogs_data.json', JSON.stringify(blogs, null, 2));
console.log('Saved to blogs_data.json successfully! Sample:');
blogs.slice(0, 5).forEach((b, i) => console.log(`[${i+1}] ${b.name} (${b.date})`));
