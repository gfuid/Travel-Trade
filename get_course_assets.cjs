const https = require('https');
const fs = require('fs');

https.get('https://travel-trade.co.in/beginner-export-course', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    fs.writeFileSync('c:/Project/Travel-Trade/course_dump.html', data);
    console.log('Saved course_dump.html, length:', data.length);
    // Find background colors or class styles
    const bgColors = data.match(/#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3}|rgba?\([^)]+\)/g) || [];
    console.log('Sample colors:', [...new Set(bgColors)].slice(0, 30));
  });
}).on('error', console.error);
