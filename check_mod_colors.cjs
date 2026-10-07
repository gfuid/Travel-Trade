const fs = require('fs');
let html = fs.readFileSync('c:/Project/Travel-Trade/course_dump.html', 'utf8');

['Find Your Perfect Market', 'Safeguard Your Exports', 'Scale Your Exports'].forEach(term => {
  const p = html.indexOf(term);
  if (p !== -1) {
    const s = html.slice(Math.max(0, p - 1200), p + 1200);
    const matches = s.match(/"color":\[0,"([^"]+)"\]/g) || [];
    console.log(term, matches);
  }
});
