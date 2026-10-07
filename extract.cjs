const fs = require('fs');

const content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

// 1. Find all image URLs
const imgRegex = /https?:\/\/[^\s"'()><]+\.(?:png|jpg|jpeg|webp|svg|jfif)/gi;
const allImgs = Array.from(new Set(content.match(imgRegex) || []));
console.log('=== TOTAL UNIQUE IMAGES FOUND:', allImgs.length);
allImgs.forEach((img, i) => console.log(`${i + 1}: ${img}`));

// 2. Also search for Zyrosite asset names
const assetRegex = /([a-zA-Z0-9_\-\.]+\.(?:png|jpg|jpeg|webp|svg|jfif))/gi;
const assetMatches = Array.from(new Set(content.match(assetRegex) || []));
const zyroAssets = assetMatches.filter(a => !a.startsWith('http'));
console.log('\n=== ASSET FILE NAMES (' + zyroAssets.length + ') ===');
zyroAssets.slice(0, 30).forEach(a => console.log(a));
