const fs = require('fs');

let html = fs.readFileSync('c:/Project/Travel-Trade/course_dump.html', 'utf8');
html = html.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

const modules = [
  'Kickstart Your Export Journey',
  'Find Your Perfect Market',
  'Prepare Your Product',
  'Master Shipping with Confidence',
  'Secure Your Profits',
  'Conquer Export Paperwork',
  'Seal the Deal',
  'Win Global Buyers',
  'Safeguard Your Exports',
  'Scale Your Exports'
];

modules.forEach((title, idx) => {
  const pos = html.indexOf(title);
  if (pos !== -1) {
    const chunk = html.slice(Math.max(0, pos - 500), pos + 1500);
    // Find background colors in chunk
    const bgColors = chunk.match(/background-color:[^;"]+|background:[^;"]+|"color":\[0,"([^"]+)"\]|"background":\[0,"([^"]+)"\]/gi) || [];
    console.log(`\n=== Module ${idx + 1}: ${title} ===`);
    console.log('Colors found in block:', bgColors.slice(0, 5));
    
    // Find next batch & fees
    const batchMatch = chunk.match(/Next Batch:[^<"\n]+/i);
    const feesMatch = chunk.match(/Fees:[^<"\n]+/i) || chunk.match(/₹[\d,]+/);
    if (batchMatch) console.log('  Batch:', batchMatch[0]);
    if (feesMatch) console.log('  Fees:', feesMatch[0]);
  }
});
