const fs = require('fs');

const content = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/25/content.md', 'utf8');

// Let's write a script that parses all text sections inside .block
const blockRegex = /<section[^>]*id="([^"]*)"[^>]*>([\s\S]*?)<\/section>/gi;
let match;
let count = 0;
while ((match = blockRegex.exec(content)) !== null) {
  count++;
  const id = match[1];
  const innerHtml = match[2];
  // Strip tags but keep some formatting
  const text = innerHtml
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  console.log(`\n================ SECTION #${count} (id: ${id}) ================`);
  console.log(text.slice(0, 500));
}

// Also check any div with class block
const divBlockRegex = /<div[^>]*class="[^"]*block[^"]*"[^>]*id="([^"]*)"[^>]*>([\s\S]*?)<\/div>/gi;
let divCount = 0;
while ((match = divBlockRegex.exec(content)) !== null) {
  divCount++;
  const id = match[1];
  const innerHtml = match[2];
  const text = innerHtml
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  console.log(`\n================ DIV BLOCK #${divCount} (id: ${id}) ================`);
  console.log(text.slice(0, 500));
}
