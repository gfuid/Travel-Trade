const fs = require('fs');

let content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

content = content.replace(/&quot;/g, '"')
                 .replace(/&amp;/g, '&')
                 .replace(/&#39;/g, "'")
                 .replace(/&lt;/g, '<')
                 .replace(/&gt;/g, '>');

// Look for all blog objects in pageData
let pos = 0;
const blogs = [];
const seenSlugs = new Set();

while (true) {
  const idx = content.indexOf('"type":[0,"blog"]', pos);
  if (idx === -1) break;
  const snippet = content.slice(Math.max(0, idx - 100), idx + 1800);
  
  const nameMatch = snippet.match(/"name":\[0,"([^"]+)"\]/);
  const slugMatch = snippet.match(/"slug":\[0,"([^"]+)"\]/);
  const dateMatch = snippet.match(/"date":\[0,"([^"]+)"\]/);
  const imgMatch = snippet.match(/"coverImagePath":\[0,"([^"]+)"\]/);
  const descMatch = snippet.match(/"description":\[0,"([^"]+)"\]/);
  const authorMatch = snippet.match(/"authorName":\[0,"([^"]+)"\]/);
  const readMatch = snippet.match(/"minutesToRead":\[0,"([^"]+)"\]/);

  const slug = slugMatch ? slugMatch[1] : `blog-${blogs.length + 1}`;
  if (!seenSlugs.has(slug)) {
    seenSlugs.add(slug);
    const coverFile = imgMatch ? imgMatch[1] : '';
    let imgUrl = '';
    if (coverFile) {
      if (coverFile.startsWith('http')) {
        imgUrl = coverFile;
      } else {
        imgUrl = `https://assets.zyrosite.com/Yan6M3B8nJtzw6MK/${coverFile}`;
      }
    } else {
      imgUrl = 'https://images.unsplash.com/photo-1589924086389-f14f1ddf64b1?auto=format&fit=crop&w=600&q=80';
    }

    blogs.push({
      id: `blog-${blogs.length + 1}`,
      name: nameMatch ? nameMatch[1] : 'Article',
      slug: slug,
      date: dateMatch ? dateMatch[1].slice(0, 10) : '2024-05-10',
      readTime: (readMatch ? readMatch[1] : '4') + ' min read',
      img: imgUrl,
      desc: descMatch ? descMatch[1] : 'Comprehensive analysis on agricultural commodity trade, tariffs, and logistics trends.',
      content: descMatch ? descMatch[1] : '',
      author: authorMatch ? authorMatch[1] : 'Athish Ravikanth'
    });
  }

  pos = idx + 20;
}

console.log(`TOTAL UNIQUE BLOGS EXTRACTED: ${blogs.length}`);
fs.writeFileSync('c:/Project/Travel-Trade/frontend/src/data/all_blogs.json', JSON.stringify(blogs, null, 2));
