const fs = require('fs');

const css = fs.readFileSync('C:/Users/ACER/.gemini/antigravity-ide/brain/ad5df931-9db8-43c4-bb91-1b01a2635eef/.system_generated/steps/69/content.md', 'utf8');

// Find font-family occurrences
const fontMatches = Array.from(new Set(css.match(/font-family:[^;]+/gi) || []));
console.log('=== FONTS ===');
console.log(fontMatches);

// Find color variables and hex codes
const hexColors = Array.from(new Set(css.match(/#[0-9a-fA-F]{3,8}\b/g) || []));
console.log('\n=== HEX COLORS (' + hexColors.length + ') ===');
console.log(hexColors.slice(0, 30));

// Find root variables
const rootVars = css.match(/--[a-zA-Z0-9\-]+:\s*[^;]+/g) || [];
console.log('\n=== CSS VARIABLES (' + rootVars.length + ') ===');
console.log(Array.from(new Set(rootVars)).slice(0, 30));
