const fs = require('fs');

const content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

// Find all occurrences of blocks in json
// Zyro/Hostinger serializes blocks as key-value pairs or objects
const blockKeys = ["znL2z4", "zQ3a6x", "zev5kS", "zBHifi", "zuAkPs", "zR2yLP", "z4AT92", "z5japC", "z5Qn_5", "zmM-lI", "z5fpcs", "zZhPa-", "zEWHkx", "zMwPqs", "zg94ZW", "z06OfZ"];

console.log('--- SEARCHING FOR BLOCK DEFINITIONS ---');

blockKeys.forEach(k => {
  const idx = content.indexOf(`"${k}"`);
  if (idx !== -1) {
    // print snippet around this block
    const snippet = content.slice(idx, idx + 1000);
    console.log(`\n=== BLOCK ${k} ===`);
    console.log(snippet.slice(0, 400));
  } else {
    console.log(`Block ${k} not found directly`);
  }
});
